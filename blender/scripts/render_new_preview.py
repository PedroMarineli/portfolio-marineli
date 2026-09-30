import bpy
import math

bpy.ops.wm.read_factory_settings(use_empty=True)
glb_path = r"c:\Users\pedro\OneDrive\Desktop\repositories\portfolio-marineli\public\penguin_avatar.glb"
bpy.ops.import_scene.gltf(filepath=glb_path)

# Set up camera: Model faces -Y (or glTF +Z in three.js).
# In Blender, since model faces -Y:
# Camera at (0, -3.5, 0.2), looking towards +Y
cam_data = bpy.data.cameras.new("Camera")
cam_obj = bpy.data.objects.new("Camera", cam_data)
bpy.context.collection.objects.link(cam_obj)
cam_obj.location = (0.0, -3.5, 0.1)
cam_obj.rotation_euler = (math.radians(88), 0, 0)
bpy.context.scene.camera = cam_obj

# Set up lighting
light_data = bpy.data.lights.new(name="Sun", type='SUN')
light_data.energy = 2.5
light_obj = bpy.data.objects.new("Sun", light_data)
bpy.context.collection.objects.link(light_obj)
light_obj.location = (2.0, -3.0, 3.0)
light_obj.rotation_euler = (math.radians(45), math.radians(15), math.radians(-30))

# Fill light
fill_data = bpy.data.lights.new(name="Fill", type='POINT')
fill_data.energy = 80.0
fill_data.color = (0.8, 0.9, 1.0)
fill_obj = bpy.data.objects.new("Fill", fill_data)
bpy.context.collection.objects.link(fill_obj)
fill_obj.location = (-2.0, -2.5, 1.0)

# Render settings
bpy.context.scene.render.resolution_x = 512
bpy.context.scene.render.resolution_y = 512
bpy.context.scene.render.image_settings.file_format = 'PNG'
output_path = r"c:\Users\pedro\OneDrive\Desktop\repositories\portfolio-marineli\blender\models\penguin_new_preview.png"
bpy.context.scene.render.filepath = output_path
bpy.ops.render.render(write_still=True)
print("Rendered new preview to:", output_path)
