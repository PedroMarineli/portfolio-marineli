import bpy
import math
import mathutils

def create_wing_mesh(name, is_left=True):
    mesh = bpy.data.meshes.new(name + "_Mesh")
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    
    sign = -1 if is_left else 1
    
    # Wing modeled in local space with origin (0,0,0) at the shoulder joint
    verts = [
        (0.0, 0.08, 0.0),            # 0: shoulder top-front
        (0.0, -0.08, 0.0),           # 1: shoulder top-back
        (sign * 0.18, 0.06, -0.22),  # 2: mid outer-front
        (sign * 0.18, -0.06, -0.22), # 3: mid outer-back
        (sign * 0.06, 0.0, -0.52),   # 4: wing tip
        (0.0, 0.0, -0.25),           # 5: mid inner
    ]
    
    faces = [
        (0, 1, 3, 2), # top outer facet
        (2, 3, 4),    # tip outer facet
        (0, 2, 5),    # front facet
        (2, 4, 5),    # front lower facet
        (1, 5, 3),    # back facet
        (3, 5, 4),    # back lower facet
        (0, 5, 1),    # shoulder inner cap
    ]
    
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    
    # Position at shoulder
    shoulder_x = sign * 0.76
    shoulder_y = -0.06
    shoulder_z = -0.05
    obj.location = (shoulder_x, shoulder_y, shoulder_z)
    
    # Rest rotation: tucked slightly inwards against the torso
    obj.rotation_euler = (0.05, sign * 0.12, 0.0)
    
    return obj

def setup_wing_material():
    mat = bpy.data.materials.get("Asa")
    if not mat:
        mat = bpy.data.materials.new("Asa")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs['Base Color'].default_value = (0.045, 0.052, 0.075, 1.0)
        bsdf.inputs['Roughness'].default_value = 0.65
    return mat

def parent_to_bone_keep_transform(obj, arm_obj, bone_name):
    mw = obj.matrix_world.copy()
    obj.parent = arm_obj
    obj.parent_type = 'BONE'
    obj.parent_bone = bone_name
    bone_data = arm_obj.data.bones[bone_name]
    bone_world = arm_obj.matrix_world @ bone_data.matrix_local
    obj.matrix_parent_inverse = bone_world.inverted()
    obj.matrix_world = mw

def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    
    # 1. Import backup original GLB
    glb_in = r"c:\Users\pedro\OneDrive\Desktop\repositories\portfolio-marineli\public\penguin_avatar.backup.glb"
    bpy.ops.import_scene.gltf(filepath=glb_in)
    
    beak = None
    body = None
    eye_l = None
    eye_r = None
    
    for obj in bpy.data.objects:
        if obj.type == 'MESH':
            if obj.data.materials and obj.data.materials[0].name == 'bico':
                beak = obj
            elif obj.data.materials and obj.data.materials[0].name == 'olho':
                if obj.location.y < 0:
                    eye_l = obj
                else:
                    eye_r = obj
            elif obj.data.materials and obj.data.materials[0].name == 'Materiais':
                body = obj
                
    # 2. Rotate model -90 deg Z so forward is -Y (exports to Three.js as +Z forward)
    rot_mat = mathutils.Matrix.Rotation(-math.pi / 2, 4, 'Z')
    for obj in [body, beak, eye_l, eye_r]:
        obj.matrix_world = rot_mat @ obj.matrix_world
        bpy.context.view_layer.objects.active = obj
        obj.select_set(True)
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        obj.select_set(False)

    body.name = "Body"
    beak.name = "Beak"
    eye_l.name = "Eye_L"
    eye_r.name = "Eye_R"
    
    # Center origins for parts
    for obj in [beak, eye_l, eye_r]:
        bpy.context.view_layer.objects.active = obj
        obj.select_set(True)
        bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='MEDIAN')
        obj.select_set(False)

    # 3. Create Wings
    wing_l = create_wing_mesh("Wing_L", is_left=True)
    wing_r = create_wing_mesh("Wing_R", is_left=False)
    mat_wing = setup_wing_material()
    wing_l.data.materials.append(mat_wing)
    wing_r.data.materials.append(mat_wing)
    
    bpy.context.view_layer.update()

    # 4. Create Armature
    arm_data = bpy.data.armatures.new("Penguin_Armature")
    arm_obj = bpy.data.objects.new("Penguin_Armature", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    
    bpy.ops.object.mode_set(mode='EDIT')
    
    bone_root = arm_data.edit_bones.new("Root")
    bone_root.head = (0.0, 0.0, -0.85)
    bone_root.tail = (0.0, 0.0, -0.45)
    
    bone_spine = arm_data.edit_bones.new("Spine")
    bone_spine.head = (0.0, 0.0, -0.45)
    bone_spine.tail = (0.0, 0.0, 0.0)
    bone_spine.parent = bone_root
    
    bone_head = arm_data.edit_bones.new("Head")
    bone_head.head = (0.0, 0.0, 0.0)
    bone_head.tail = (0.0, 0.0, 0.75)
    bone_head.parent = bone_spine
    
    bone_wing_l = arm_data.edit_bones.new("Wing_L")
    bone_wing_l.head = wing_l.location
    bone_wing_l.tail = (wing_l.location.x - 0.2, wing_l.location.y, wing_l.location.z - 0.4)
    bone_wing_l.parent = bone_spine
    
    bone_wing_r = arm_data.edit_bones.new("Wing_R")
    bone_wing_r.head = wing_r.location
    bone_wing_r.tail = (wing_r.location.x + 0.2, wing_r.location.y, wing_r.location.z - 0.4)
    bone_wing_r.parent = bone_spine
    
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.context.view_layer.update()
    
    # 5. Parent Body via Armature modifier with vertex weights
    body.vertex_groups.clear()
    vg_head = body.vertex_groups.new(name="Head")
    vg_spine = body.vertex_groups.new(name="Spine")
    
    for v in body.data.vertices:
        z = v.co.z
        if z >= 0.1:
            vg_head.add([v.index], 1.0, 'REPLACE')
        elif z <= -0.2:
            vg_spine.add([v.index], 1.0, 'REPLACE')
        else:
            factor = (z - (-0.2)) / 0.3
            vg_head.add([v.index], factor, 'REPLACE')
            vg_spine.add([v.index], 1.0 - factor, 'REPLACE')
            
    mod = body.modifiers.new(name="Armature", type='ARMATURE')
    mod.object = arm_obj
    body.parent = arm_obj
    
    # Parent Beak, Eyes to Head bone preserving world transform
    parent_to_bone_keep_transform(beak, arm_obj, "Head")
    parent_to_bone_keep_transform(eye_l, arm_obj, "Head")
    parent_to_bone_keep_transform(eye_r, arm_obj, "Head")
    
    # Parent Wings to Wing bones preserving world transform
    parent_to_bone_keep_transform(wing_l, arm_obj, "Wing_L")
    parent_to_bone_keep_transform(wing_r, arm_obj, "Wing_R")
    
    bpy.context.view_layer.update()

    # 6. Create Animation Actions
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode='POSE')
    
    pose_root = arm_obj.pose.bones["Root"]
    pose_spine = arm_obj.pose.bones["Spine"]
    pose_head = arm_obj.pose.bones["Head"]
    pose_wing_l = arm_obj.pose.bones["Wing_L"]
    pose_wing_r = arm_obj.pose.bones["Wing_R"]
    
    for pb in [pose_root, pose_spine, pose_head, pose_wing_l, pose_wing_r]:
        pb.rotation_mode = 'XYZ'
        pb.location = (0, 0, 0)
        pb.rotation_euler = (0, 0, 0)
        pb.scale = (1, 1, 1)

    # -------------------------------------------------------------------------
    # ACTION 1: "Idle" (Breathing loop, 60 frames = 2.0s @ 30fps)
    # -------------------------------------------------------------------------
    act_idle = bpy.data.actions.new(name="Idle")
    arm_obj.animation_data_create()
    arm_obj.animation_data.action = act_idle
    
    # Keyframe 0
    pose_spine.location = (0, 0, 0)
    pose_spine.scale = (1, 1, 1)
    pose_spine.keyframe_insert(data_path='location', frame=0)
    pose_spine.keyframe_insert(data_path='scale', frame=0)
    pose_head.rotation_euler = (0, 0, 0)
    pose_head.keyframe_insert(data_path='rotation_euler', frame=0)
    pose_wing_l.rotation_euler = (0, 0, 0)
    pose_wing_l.keyframe_insert(data_path='rotation_euler', frame=0)
    pose_wing_r.rotation_euler = (0, 0, 0)
    pose_wing_r.keyframe_insert(data_path='rotation_euler', frame=0)
    
    # Keyframe 30 (Inhale peak)
    pose_spine.location = (0, 0, 0.035)
    pose_spine.scale = (1.025, 1.025, 1.0)
    pose_spine.keyframe_insert(data_path='location', frame=30)
    pose_spine.keyframe_insert(data_path='scale', frame=30)
    pose_head.rotation_euler = (0.025, 0, 0)
    pose_head.keyframe_insert(data_path='rotation_euler', frame=30)
    pose_wing_l.rotation_euler = (0.0, 0.0, 0.12)
    pose_wing_l.keyframe_insert(data_path='rotation_euler', frame=30)
    pose_wing_r.rotation_euler = (0.0, 0.0, -0.12)
    pose_wing_r.keyframe_insert(data_path='rotation_euler', frame=30)
    
    # Keyframe 60 (Back to rest)
    pose_spine.location = (0, 0, 0)
    pose_spine.scale = (1, 1, 1)
    pose_spine.keyframe_insert(data_path='location', frame=60)
    pose_spine.keyframe_insert(data_path='scale', frame=60)
    pose_head.rotation_euler = (0, 0, 0)
    pose_head.keyframe_insert(data_path='rotation_euler', frame=60)
    pose_wing_l.rotation_euler = (0, 0, 0)
    pose_wing_l.keyframe_insert(data_path='rotation_euler', frame=60)
    pose_wing_r.rotation_euler = (0, 0, 0)
    pose_wing_r.keyframe_insert(data_path='rotation_euler', frame=60)
    

    track_idle = arm_obj.animation_data.nla_tracks.new()
    track_idle.name = "Idle"
    track_idle.strips.new("Idle", 0, act_idle)

    # -------------------------------------------------------------------------
    # ACTION 2: "Wave" (Enthusiastic wave with right wing, 45 frames = 1.5s)
    # -------------------------------------------------------------------------
    act_wave = bpy.data.actions.new(name="Wave")
    arm_obj.animation_data.action = act_wave
    
    for pb in [pose_root, pose_spine, pose_head, pose_wing_l, pose_wing_r]:
        pb.location = (0, 0, 0)
        pb.rotation_euler = (0, 0, 0)
        pb.scale = (1, 1, 1)

    # Frame 0: Rest
    pose_wing_r.rotation_euler = (0, 0, 0)
    pose_wing_r.keyframe_insert(data_path='rotation_euler', frame=0)
    pose_head.rotation_euler = (0, 0, 0)
    pose_head.keyframe_insert(data_path='rotation_euler', frame=0)
    
    # Frame 10: Lift wing up high into wave pose
    pose_wing_r.rotation_euler = (0.2, 0.0, -2.4)
    pose_wing_r.keyframe_insert(data_path='rotation_euler', frame=10)
    pose_head.rotation_euler = (0.05, 0.08, -0.1) # inquisitive friendly head tilt
    pose_head.keyframe_insert(data_path='rotation_euler', frame=10)
    
    # Frame 18: Wave flap out
    pose_wing_r.rotation_euler = (0.2, 0.0, -1.9)
    pose_wing_r.keyframe_insert(data_path='rotation_euler', frame=18)
    
    # Frame 26: Wave flap in
    pose_wing_r.rotation_euler = (0.2, 0.0, -2.5)
    pose_wing_r.keyframe_insert(data_path='rotation_euler', frame=26)
    
    # Frame 34: Wave flap out
    pose_wing_r.rotation_euler = (0.2, 0.0, -2.0)
    pose_wing_r.keyframe_insert(data_path='rotation_euler', frame=34)
    
    # Frame 45: Return smoothly to rest
    pose_wing_r.rotation_euler = (0, 0, 0)
    pose_wing_r.keyframe_insert(data_path='rotation_euler', frame=45)
    pose_head.rotation_euler = (0, 0, 0)
    pose_head.keyframe_insert(data_path='rotation_euler', frame=45)
    

    track_wave = arm_obj.animation_data.nla_tracks.new()
    track_wave.name = "Wave"
    track_wave.strips.new("Wave", 0, act_wave)

    bpy.ops.object.mode_set(mode='OBJECT')
    
    # 7. Save master .blend file
    blend_path = r"c:\Users\pedro\OneDrive\Desktop\repositories\portfolio-marineli\blender\models\penguin_avatar.blend"
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print("Master .blend saved successfully to:", blend_path)
    
    # 8. Export rigged GLB to public/
    glb_out = r"c:\Users\pedro\OneDrive\Desktop\repositories\portfolio-marineli\public\penguin_avatar.glb"
    bpy.ops.export_scene.gltf(
        filepath=glb_out,
        export_format='GLB',
        use_selection=False,
        export_apply=False,
        export_animations=True,
        export_nla_strips=True,
        export_def_bones=True,
        export_optimize_animation_size=True
    )
    print("Exported GLB to:", glb_out)

if __name__ == '__main__':
    main()
