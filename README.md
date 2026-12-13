# Overview

This repository contains my CS 499 Computer Science Capstone ePortfolio at Southern New Hampshire University. 

# Professional Self-Assessment

# Education Background

Hello, I am Amethyst Long. I first studied computer science and earned my associate degree in 2020, and started my Bachelor of science in computer science at Southern New Hampshire University in September of 2024. Working through this degree and building this ePortfolio is clear proof of how I plan projects, spot flaws, and test fixes. It also shows what I value when working: clear documentation, dependable systems, and problem-solving. I currently work as a pharmacy technician rather than a software engineer but I still apply the values and habits I have learned while earning these degrees in my workplace.

# Core Skills Across the Program

* Collaborating in a Team Environment: Good teamwork as a software developer starts with leaving code notes and clear documentation so that someone else can read it and understand it without second guessing. Through the narratives describing the updates made and clear documentation presented I have demonstrated these skills in this ePortfolio.

* Communicating with Stakeholders: Writing software design documents in earlier coursework taught me how to explain technical rules, limits, and trade-offs in plain language for readers who do not write code. I use that same skill as a pharmacy technician to explain more complex concepts in a way that is easy for others to understand without needing a background for it or knowing specific terms.

* Data Structures and Algorithms: In CS 300, comparing how different structures behave as data grows taught me to weigh speed, memory, and sort order before writing code. Picking between a list, a hash table, and an ordered tree comes down to whether a task needs simple storage, fast unordered lookup, or sorted results and range searches. I used this concept when picking a binary search tree for this project.

* Software Engineering and Databases: Coursework in CS 465 taught me full-stack development and how to keep screens, routes, validation rules, and database schemas separate so a change in one place does not break another.

* Security: Over the program, security became a starting habit instead of a last step. Protecting user accounts and private records, especially in healthcare and pharmacy where privacy laws cover patient data, means checking inputs on the server, salting and hashing passwords, locking edits to signed-in users, and keeping secrets out of public repositories. 

## How the artifacts fit together

The technical artifacts linked below follow one java console application from CS 320, module 4 as I developed it into a full stack web application in Visual Studio Code. A code review video opens the portfolio by walking through the original java classes and pointing out hardcoded length limits, public setters that bypassed validation, linear list searches, and volatile memory storage. The three enhancements then build directly on each other: separating the Handlebars UI and RESTful Express routes with private class fields and validation middleware, replacing sequential list searches with a custom Binary Search Tree for ordered lookups and prefix searches, and adding MongoDB persistence backed by salted password hashing and token-based route checks.


# Code Review video link

[Code Review Video on YouTube](https://youtu.be/_OkNrHrRAsw)

# Enhancement One: Software Design and Engineering

In this enhancement, I refactored the Eclipse Java console application in Visual Studio code into separated app_server (Handlebars UI) and app_api (RESTful GET, POST, PUT, and DELETE) layers with private class fields, frozen TASK_CONSTRAINTS, and Express validation middleware. (Course Outcome 4) 

* [Original CS 320 Java Artifact](https://github.com/AL472H/AL472H.github.io/tree/main/TaskServicesModule4)
* [Enhanced Full-Stack Project Folder](https://github.com/AL472H/AL472H.github.io/tree/main/CS499-TaskServices/CS499-TaskServices)
* [Software Design and Engineering Narrative](narratives/narrative1.pdf)

# Enhancement Two: Algorithms and Data Structures

In this enhancement, I replaced the O(n) sequential ArrayList with a custom Binary Search Tree (TaskBST.js) ordered by unique taskID, adding O(log n) average lookups, ascending in-order traversal, range-pruned prefix search, three-case deletion, and recursive tree depth metrics (Course Outcome 3).

* [Algorithms and Data Structures Narrative](narratives/narrative2.pdf)
* [Binary Search Tree](https://github.com/AL472H/AL472H.github.io/blob/main/CS499-TaskServices/CS499-TaskServices/app_api/models/TaskBST.js)

# Enhancement Three: Databases

In this enhancement, I added persistent MongoDB storage via Mongoose with startup BST hydration (hydrateBST), salted PBKDF2-SHA512 password hashing, one-hour JWT authentication guarding POST, PUT, and DELETE endpoints, XSS output escaping, and environment-isolated configuration (Course Outcome 5).

* [Databases Narrative](narratives/narrative3.pdf)
* [Models and Schemas](https://github.com/AL472H/AL472H.github.io/tree/main/CS499-TaskServices/CS499-TaskServices/app_api/models)
* [Auth and Validation Middleware](https://github.com/AL472H/AL472H.github.io/tree/main/CS499-TaskServices/CS499-TaskServices/app_api/middleware)


