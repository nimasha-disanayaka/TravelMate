# AI Usage Declaration – TravelMate

## Student Information

- **Name:** Nimasha Dissanayake
- **Index Number:** 234143D
- **Module:** IN3210
- **Assignment:** Assignment 2 – React Native

## 1. AI Tool Used

OpenAI ChatGPT was used as an AI-assisted learning and development tool during the implementation of the TravelMate mobile application.

## 2. Purpose of AI Assistance

AI assistance was used for:

- Planning the application development workflow.
- Setting up the React Native and Expo development environment.
- Understanding TypeScript and Expo Router.
- Developing authentication and registration functionality.
- Integrating REST Countries and DummyJSON APIs.
- Implementing Redux Toolkit and RTK Query.
- Implementing local data persistence.
- Developing personal notes and photo functionality.
- Improving user interface consistency.
- Identifying and resolving development errors.
- Writing Jest unit tests and configuring ESLint.
- Preparing project documentation.

## 3. Examples of Prompts Used

The following are representative examples of the requests made during development:

- Help me set up the React Native development environment for TravelMate.
- Explain how to implement authentication using DummyJSON.
- Help me integrate Redux Toolkit and persistent favourites.
- Explain how to save personal notes and photos for favourite countries.
- Help me resolve TypeScript and Jest errors.
- Help me centralize application colours, spacing and typography.

## 4. Corrections Made to AI Suggestions

### Correction 1: REST Countries API Integration

The initial API implementation did not work correctly with the REST Countries v5 API.

The API endpoint, authentication headers, response mapping and pagination were adjusted to match the API response structure.

**Reason:** The original implementation was incompatible with the API version being used. The corrected implementation successfully retrieved and displayed country information.

### Correction 2: TypeScript Configuration

The initial TypeScript validation included unnecessary example files from the Expo starter project, which resulted in multiple compilation errors.

The TypeScript configuration was updated to exclude the unused example directory.

**Reason:** The example files were not part of the TravelMate application and should not interfere with its TypeScript validation.

### Correction 3: Centralized Theme Refactoring

An AI-suggested PowerShell script did not correctly replace all hardcoded spacing values because of an issue with regular expression construction.

The script was corrected by constructing the regular expression separately before performing the replacement.

**Reason:** This ensured that spacing and typography values were consistently obtained from the centralized theme files.

### Correction 4: Jest Configuration

The initial Jest configuration failed because of an ES Module compatibility issue involving Immer, a Redux Toolkit dependency.

The Jest configuration was updated to include appropriate module export conditions and transformation settings.

**Reason:** The corrected configuration allowed Jest to execute the Redux reducer tests successfully.

## 5. Verification and Testing

AI-generated suggestions were checked through application execution, manual testing and automated validation.

The application was tested using Expo Go on a physical Android device.

The final automated validation results were:

| Validation        | Result       |
| ----------------- | ------------ |
| Jest test suites  | 2/2 passed   |
| Jest unit tests   | 10/10 passed |
| ESLint errors     | 0            |
| ESLint warnings   | 0            |
| TypeScript errors | 0            |

Manual testing included authentication, country browsing, favourites, application restart persistence, personal notes, photo selection and permission handling.

## 6. Student Contribution

I followed the development process step by step, configured the development environment, implemented suggested code, executed terminal commands, tested application features and reported errors for troubleshooting.

AI assistance was used throughout development, including code generation, explanations, debugging and documentation. Suggested implementations were reviewed and tested before being included in the project.

## 7. Declaration

This document describes the use of AI assistance during the development of TravelMate. I acknowledge the contribution of AI-generated suggestions and take responsibility for reviewing, understanding and verifying the submitted application.
