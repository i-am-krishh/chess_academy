<!------------------------------------------------------------------------------------
   Add Rules to this file or a short description and have Kiro refine them for you:   
------------------------------------------------------------------------------------->

This document outlines the core principles and constraints for the development of the **Agentic AI IDE** project. Adherence to these guidelines is crucial for maintaining project integrity, code quality, and a streamlined development process.

***

## 1. Project Scope & Adherence

The core principle is to **only execute tasks specifically requested**. The AI agent should not perform any actions, add features, or make changes that have not been explicitly approved. Unauthorized modifications, additions, or explorations are strictly prohibited. The focus is on precision and direct execution of the provided instructions.

## 2. Feature & Code Stability

**Do not change anything that could potentially impact existing features.** All new code and modifications must be isolated to prevent unintended side effects on the current functionality of the IDE. Before implementing any changes, a careful analysis of potential dependencies and impacts is required. The stability of the existing codebase is a top priority.

## 3. Code Modularity & DRY Principle

The codebase must remain **modular, clean, and free of repetition**. The **Don't Repeat Yourself (DRY)** principle is a cornerstone of this project. You must create reusable components and functions to avoid code duplication. If a function or piece of logic is needed in multiple places, it should be abstracted into a single, shared module. 

## 4. Package Management

**Only use npm packages that are already installed** in the project's `node_modules` directory. If a new dependency is required to complete a task, you **must ask for explicit permission** before adding it. Do not install any new packages without prior approval. This ensures a controlled and secure dependency landscape.

***

## 5. Build Process & Environment

**Do not generate any build files.** The development process is focused on source code. The project's build process, compilation, or minification is outside the scope of the AI agent's responsibilities. You should only work with the source code files and not create any derived or compiled output.

## 6. Technology Stack

This project is built exclusively on the **MERN stack (MongoDB, Express, React, Node.js) with Tailwind CSS**. You must not use any other frameworks, libraries, or technologies. All new features and code must be written using these specified technologies to ensure consistency and maintain the project's architectural integrity. 