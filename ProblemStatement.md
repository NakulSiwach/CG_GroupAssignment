CS606: Computer Graphics / Term 1 (2025-26) / Group Assignment
International Institute of Information Technology Bangalore
Pre-Announcement Date: October 05, 2025 / Announcement: October 07, 2025
Submission Deadline: 11:59 pm IST, December 08, 2025 (Monday)
Demos: December 09, 2025 (Tuesday, in person; on campus)
Summary:
The group assignment should build up on assignments-1 and 2 (A1 and A2), and hence is a
combination of two subsequent assignments, A3 and A4.
 [A3] Lighting & texture mapping – 15% of final grade
 [A4] Animation – 15% of final grade
 Groups of 2 students
Learning Objectives:
 [A3] Implementing Gouraud and Phong shading models, and toggle between them.
 [A3] Setting up local illumination with multiple light sources using Blinn-Phong illumination
models.
 [A3] Texture mapping experiments with checkerboard texture and a natural texture.
 [A4] Modeling a dynamic scene with a Scene Graph and relative transforms.
 [A4] Procedural animation of a scene including collision detection.
 [A4] Dynamic lights and camera.
Deliverables:
 Separate submissions shall be done for A3 and A4.
 Each team member shall own up a distinct part of both A3 and A4. Both A3 and A4 are also
conveniently split into 3 objectives each to allow each student to own 1-2 objectives across
both. The demo will involve a code walk-through by individual contributors. The
expectation of completion of the objectives will be dependent on the group size.
 Both A3 and A4 will have a joint demo and viva component with the instructor.
 The demo will involve a code walk-through by individual contributors.
 A3 requires the submission of code and a folder of screenshots on LMS.
 A4 requires the submission of code, a folder of screenshots of a demo in video format on
LMS. The video demo can focus on the animation generated.
 It is expected that for both A3 and A4, the team shall integrate the individual parts to
submit joint work. No report is required, as viva and demo will be done in lieu of a report.
 It is sufficient that the team representative makes a single submission on LMS for
the entire team.
 All team members may also submit individual contributions that are over and above
the joint work as separate submissions through LMS, but this will be evaluated only
after the concerned students mention the same during the demo.
 The evaluation for A3 and A4 is based on the submissions on LMS.
A3 - Lighting and Texture Mapping
The objective of this assignment is to set up lighting, implement local illumination shading models,
and texture mapping using a checkerboard pattern. The implementation of A3 is to be considered
as a sandbox/experimental testbed for that for A4. There are 3 tasks in this assignment.
Model: Render an object model (e.g., Stanford bunny, Beethoven) using a ply file. There are
several files available at https://people.sc.fsu.edu/~jburkardt/data/ply/ply.html You can use other
sources for ply files. All sources must be credited in the report. The sample code for
importing/reading ply/obj files to WebGL can also be sourced from the internet.
1. After rendering the model, the goal is to use a user interaction as done for a scale widget,
shown in https://anzeljg.github.io/rin2/book2/2405/docs/tkinter/scale.html through key
or mouse bindings to demonstrate different optical properties, similar to the spheres in
Figure 1. The rendering can show 2 or more mesh objects (without crowding) imported
from different files placed next to each other, as shown in Figure 2.
2. You can use key bindings to either provide independent changes to optical properties for
each object, or change optical properties together for all the models uniformly.
3. The scene rendered in #1 is to be used for the three tasks given below.
Task-1 (Shading Model):
Implement Gouraud and Phong shading using vertex and fragment shaders, respectively. Gouraud
shading may be set as the default shader for all meshes. Keyboard control is to be used to toggle
between Gouraud and Phong shading.
Task-2 (Local Illumination Model):
Implement Blinn-Phong (local) illumination model to perform lighting using 2 or more light
sources. Here, use scenarios of (a) 1 light source (to reproduce the result in Figure 1), and (b) light
sources. These light sources are stationary. The light sources must be drawn in the scene to
demonstrate its location. There can be key bindings to show/hide the lights.
Task-3 (Texture Mapping):
There are two texture patterns -- use the wood-grain texture and the checkerboard texture on the
imported meshes. For the checkerboard pattern, perform both spherical and cylindrical texture
maps for a domino arrangement. Figure 3 shows a sample rendering of a multi-object scene.
The checkerboard texture can be generated as given in the function makeCheckImage in
https://www.glprogramming.com/red/chapter09.html or can be downloaded as a high-resolution
image. Programmatic generation of the image gives more control for getting high-resolution
images without the quality drop owing to compression in different image formats, and also,
opportunities to experiment with image sizes for the texture.
Implementation Notes:
1. The students are strongly encouraged to use the Javascript library Three.js in this
assignment. This library provides high-level objects such as scene objects, mesh objects,
lights, cameras, etc. The properties and others may be manipulated using high-level
operations to achieve your objectives. This implementation is to be reused for A4.
2. There is enough room for creativity and hence the A3 implementation must not appear
similar to the other teams in the class.
![alt text](image.png)
Figure 1: Results rendering using lighting with varying specular and diffuse reflectances.
Image courtesy: https://in.mathworks.com/help/matlab/creating_plots/reflectance-characteristics-of-graphicsobjects.
html
![alt text](image-1.png)
Figure 2: Placement of different meshes within the same scene in a Cornell box, as an example.
Image courtesy:https://ctevideoproduction.blogspot.com/2015/09/create-cornell-box-and-render-with.html
Spherical Mapping
Cylindrical Mapping
![alt text](image-2.png)
Figure 3: Texture mapping rendering using spherical and cylindrical mapping.
Image courtesy: Wolfe, R. (1997). Teaching Texture Mapping Visually. ACM Computer Graphics, 31(4), 66-70.
A4 -Rube Goldberg Machines
The objective of this assignment is to generate the rendering for a chain reaction, done on a Rube
Goldberg machine (RGM).
Several example renderings are provided in a montage video at https://www.youtube.com/watch?
v=Oszl95YWfbs&t=65s
More information to understand what an RGM is:
https://en.wikipedia.org/wiki/Rube_Goldberg_machine

![alt text](image-3.png)
Figure 4: An Example of a Rube Goldberg Machine (RGM)
Image Courtesy: https://www.pinterest.com/pin/stem-stuff--17803361023603186/
We will attempt something that is more achievable in the scheme of this course.
RGM Setup: The animation required for A4 should include at least 3 steps of chain reactions. You
can get creative of the setup of the RGM you wish to design using different components, such as,
linear/curved tunnels, gears, see-saws, dominos, etc. The arrangements can be straight to a great
extent, with sufficient turns between components, to simplify the rendering and the animations.
Trigger(s): The goal is to use a rolling mirror-like/silver marble as a trigger to start the chain
reaction, as shown in the montage video. There should be at least one reaction guided by gravity
(I,e, a free fall motion), and at least one action where the ball should roll a second larger/smaller
ball that acts as a trigger for a chain reaction.
Task 1: Model and Scene Graph
You can use any geometry, including simple spheres, cylinders, and cuboids, as the moving/rolling
objects, and any combination of mechanisms/arrangements. Use textures and lighting/shading
models from A3 to color the objects.
Use a scene graph to model the objects in the scene, and especially to manage dependencies
between objects. At least one step in the animation should involve the motion of one object
constrained by (relative to) the motion of a second object. And this should be modeled as a
dependency in the scene graph.
Task 2: Animation including Collision Detection
Implement each animation step in 3 parts:
1. animation of one or more objects - rolling, falling, etc. The motion may be constrained by
other objects (e.g., a ball rolling down a face of a box)
2. detection of collision with another object.
3. reaction to the collision - on the first object and on the second, which then executes step 1.
4. A fallen domino must be rendered of a different shade of the same color to give the effects
seen in elaborate domino arrangements (ref. YouTube channel).
Task 3: Dynamic Lights & Camera
The scene is lit by a set of 3 lights:
 a point source at a fixed location and illuminating the entire scene
 a directional spotlight fixed at a certain height on one side of the scene and lighting the
middle of the scene
 a moving spotlight that follows the object that is currently moving (the focus of the
animation at that point). This spotlight is at a fixed location but points toward the moving
object
Each of these lights can be toggled on or off. Use different colors for each of the lights, so that
their effect is visible.
The scene can be viewed through one of 2 cameras:
1. A camera located above the scene, and can be rotated about the scene using a trackball
mechanism
2. A camera that is fixed a certain small distance above one of the moving objects and follows
the (translation) motion of the object. The camera can be rotated about a vertical axis
through user commands.
3. Controls allow switching between the camera modes.
Implementation notes:
1. This assignment is structured to enable the maximum reuse of designs and code from A2
and A3. The students should reuse modules such as rotations using quaternions and
trackball, mechanisms for keyboard controls, shaders, etc.
2. Note that effects such as a ball rolling down an incline can be computed as the
(constrained) translation of the ball down the incline, and a rotation at a rate proportional
to the translation speed.
3. For detecting collision between a moving object and a mechanism, you can build in
simplifying assumptions about where and how to check for collisions, so long as the actual
collision detection is done at run-time based on the position of the relevant objects.
4. There is enough room for creativity and hence the A4 implementation must not appear
similar to the other teams in the class.
Rubrics:
30% of final grade – Marks out of 30
 10 marks for implementation of A3 .
 15 marks for implementation of A4
 5 marks for demo and viva