import bpy

blend_path = r"c:\Users\pedro\OneDrive\Desktop\repositories\portfolio-marineli\blender\models\penguin_avatar.blend"
bpy.ops.wm.open_mainfile(filepath=blend_path)

for obj in bpy.data.objects:
    print(f"OBJ: {obj.name}, type: {obj.type}, parent: {obj.parent.name if obj.parent else None}")
    if obj.type == 'MESH':
        print(f"  verts: {len(obj.data.vertices)}, bounds: {[list(v) for v in obj.bound_box]}")
        print(f"  materials: {[m.name for m in obj.data.materials]}")
        print(f"  visible_camera: {obj.visible_camera}, hide_render: {obj.hide_render}, hide_viewport: {obj.hide_viewport}")
