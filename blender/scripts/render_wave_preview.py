import bpy
import math

# Load the saved .blend file so actions are intact
blend_path = r"c:\Users\pedro\OneDrive\Desktop\repositories\portfolio-marineli\blender\models\penguin_avatar.blend"
bpy.ops.wm.open_mainfile(filepath=blend_path)

arm_obj = bpy.data.objects.get("Penguin_Armature")
act_wave = bpy.data.actions.get("Wave")
if arm_obj and act_wave:
    arm_obj.animation_data.action = act_wave
    bpy.context.scene.frame_set(18) # Wave peak frame!

# Set up camera: slightly zoomed out to see wing waving
cam_data = bpy.data.cameras.new("Camera")
cam_obj = bpy.data.objects.new("Camera", cam_data)
bpy.context.collection.objects.link(cam_obj)
cam_obj.location = (0.0, -3.8, 0.1)
cam_obj.rotation_euler = (math.radians(88), 0, 0)
bpy.context.scene.camera = cam_obj

# Lighting
light_data = bpy.data.lights.new(name="Sun", type='SUN')
light_data.energy = 2.5
light_obj = bpy.data.objects.new("Sun", light_data)
bpy.context.collection.objects.link(light_obj)
light_obj.location = (2.0, -3.0, 3.0)
light_obj.rotation_euler = (math.radians(45), math.radians(15), math.radians(-30))

fill_data = bpy.data.lights.new(name="Fill", type='POINT')
fill_data.energy = 80.0
fill_data.color = (0.8, 0.9, 1.0)
fill_obj = bpy.data.objects.new("Fill", fill_data)
bpy.context.collection.objects.link(fill_obj)
fill_obj.location = (-2.0, -2.5, 1.0)

# Render settings
bpy.context.scene.render.resolution_x = 512
bpy.context.scene.render.resolution_y = 512
output_path = r"c:\Users\pedro\OneDrive\Desktop\repositories\portfolio-marineli\blender\models\penguin_wave_preview.png"
bpy.context.scene.render.filepath = output_path
bpy.ops.render.render(write_still=True)
print("Rendered wave frame to:", output_path)
