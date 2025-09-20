# SFU CMPT 340 Project 
# EyeSpy: Smartphone-Based Vision Testing
**EyeSpy** is a portable vision testing tool designed for smartphones. The application performs Snellen chart tests and other optometric assessments with minimal hardware, offering an accessible solution for vision care.
This repository is a template for your CMPT 340 course project.

## Features
- Conduct Snellen chart visual acuity tests.
- Using Real-Time depth sensing using device cameras. (Apple TruDepth Camera technology)
- Speech recognition for user responses.

## Important Links 

| **Resource**         | **Link**                                                                                  |
|-----------------------|------------------------------------------------------------------------------------------|
| Timesheet            | [Timesheet](https://1sfu-my.sharepoint.com/:x:/g/personal/hamarneh_sfu_ca/EfwNb9vWAwdJmBT-UL4Hj7wBxx68Ffn9JRJ50GlVDkspUg?e=eP5nyL) |
| Slack Channel        | [Slack Channel](https://app.slack.com/client/T07K7SWL5A4/C07JUJNNWDA)                     |
| Project Report       | [Overleaf Project Report](https://www.overleaf.com/project/66d0b0d6ae7460ea9a489305)      |
| Week Availability    | [Schedule](https://www.when2meet.com/?27202516-sftLm)                                     |

## Video/demo/GIF
Due to privacy concerns raised by the individual(s) present in the demo video, the recording can only be accessed through the submitted report.


## Table of Contents
1. [Demo](#demo)
2. [Project Structure](#project-structure)
3. [Installation](#installation)
4. [How to Run](#how-to-run)
5. [Reproduction](#reproduction)
6. [Guidance](#guidance)
7. [API and Resources](#api-and-resources)






<a name="demo"></a>
## 1. Example demo
## Need work over here 
A minimal example to showcase your work
```python
from amazing import amazingexample
imgs = amazingexample.demo()
for img in imgs:
    view(img)
```







<a name="project-structure"></a>
## 2. Project Structure
The project directory is organized as follows:
```plaintext
├── app                         # Main application logic
├── assets                      # Static objects
├── components                  # Reusable components
│   ├── eyespy/helpers          # Helpers for Eyespy components
│   ├── eyespy/stages           # Different stages of the visual test
│   ├── navigation              # Navigation between app screens
│   ├── DisplayLetters.tsx      # Component to show letters on screen
├── constants                   # Constants like colors and styles
├── hooks                       # Custom React hooks
├── .expo                       # Expo configuration
├── ios/android                 # Platform-specific files
├── README.md                   # This file, you are here
```

<a name="installation"></a>
See the [requirements.md](requirements.md) file for detailed instructions on how to set up the project on your local machine.


<a name="reproduction"></a>
## 5. Reproduction  

You can reproduce the results of our project by following below: </br>
1. Start the app using the installation and running instructions. </br>
2. Follow the instructions on-screen for visual acuity tests on our app. </br>
3. Depth sensing and letter identification results will be displayed in real time. </br>
> On android, depth sensing will not work due to missing hardware. </br>



<a name="guidance"></a>
## 6. Guidance
- Use [git](https://git-scm.com/book/en/v2)
    - Do NOT use history re-editing (rebase)
    - Commit messages should be informative:
        - No: 'this should fix it', 'bump' commit messages
        - Yes: 'Resolve invalid API call in updating X'
    - Do NOT include IDE folders (.idea), or hidden files. Update your .gitignore where needed.
    - Do NOT use the repository to upload data
- Use [VSCode](https://code.visualstudio.com/) or a similarly powerful IDE
- Use [Copilot for free](https://dev.to/twizelissa/how-to-enable-github-copilot-for-free-as-student-4kal)
- Sign up for [GitHub Education](https://education.github.com/) 
- Follow best practices for React Native and Expo development.
- Use `git` effectively:
  - Commit descriptive messages, e.g., "Fix speech recognition bug in S3_LeftEye.tsx."
  - Avoid committing large files or IDE-specific files.
  - Use feature branches for new additions.



<a name="api-and-resources"></a>
## 7. API for project </br>
- Below are the API we used: </br>
	- Expo Speech recognition: https://docs.expo.dev/versions/latest/sdk/speech/
	- Vision Camera API: https://react-native-vision-camera.com/
    - Expo: https://expo.dev/
    - React Native: https://reactnative.dev/
    - React Native Paper: https://callstack.github.io/react-native-paper/
