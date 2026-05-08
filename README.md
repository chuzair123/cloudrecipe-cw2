# CloudRecipe – Cloud Native Recipe Sharing Platform

## Student Details

**Student Name:** Uzair Saif Ullah  
**Module:** COM682 Cloud Native Development  
**Coursework:** Coursework 2  
**Project Title:** CloudRecipe  

---

## Project Overview

CloudRecipe is a cloud-native recipe sharing web application deployed on Microsoft Azure.

The application allows users to create, view, update, and delete cooking recipes with images. It uses Azure cloud-native services for frontend hosting, backend API deployment, image storage, NoSQL metadata storage, monitoring, and CI/CD deployment.

---

## Main Features

- Add new recipes with images
- View shared recipes
- Edit existing recipes
- Delete recipes
- Upload recipe images
- Store recipe metadata in Azure Cosmos DB
- Store recipe images in Azure Blob Storage
- REST API backend deployed on Azure App Service
- Frontend hosted using Azure Storage Static Website
- GitHub Actions used for backend CI/CD deployment
- Application Insights used for monitoring

---

## Technologies Used

### Frontend

- HTML
- CSS
- JavaScript

### Backend

- Node.js
- Express.js
- Multer

### Azure Services

- Azure App Service
- Azure Storage Static Website
- Azure Blob Storage
- Azure Cosmos DB
- Application Insights

### DevOps

- GitHub
- GitHub Actions

---

## Azure Architecture

CloudRecipe uses the following Azure cloud-native architecture:

- The frontend is hosted using Azure Storage Static Website.
- The backend REST API is hosted using Azure App Service.
- Recipe image files are stored in Azure Blob Storage.
- Recipe metadata is stored in Azure Cosmos DB as JSON documents.
- Application Insights is used for monitoring and error tracking.
- GitHub Actions is used for CI/CD deployment of the backend.

---

## Architecture Diagram

```mermaid
flowchart TD
    User[User / Browser]
    Frontend[Frontend<br>Azure Storage Static Website]
    Backend[Backend API<br>Azure App Service<br>Node.js + Express]
    Cosmos[Azure Cosmos DB<br>Recipe Metadata]
    Blob[Azure Blob Storage<br>Recipe Images]
    Insights[Application Insights<br>Monitoring]
    GitHub[GitHub Repository]
    Actions[GitHub Actions<br>CI/CD]

    User --> Frontend
    Frontend -->|REST API Requests| Backend
    Backend -->|CRUD Recipe Metadata| Cosmos
    Backend -->|Upload and Retrieve Images| Blob
    Backend --> Insights
    GitHub --> Actions
    Actions --> Backend
```

---

## Live URLs

### Frontend Website

```text
https://cw2uzairstorage.z28.web.core.windows.net
```

### Backend Health Endpoint

```text
https://cloudrecipeuzairapi-cpcyabb0gqdwbbex.francecentral-01.azurewebsites.net/api/health
```

### Backend Recipes Endpoint

```text
https://cloudrecipeuzairapi-cpcyabb0gqdwbbex.francecentral-01.azurewebsites.net/api/recipes
```

---

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks if the backend API is running |
| GET | `/api/recipes` | Retrieves all recipes |
| GET | `/api/recipes/:id` | Retrieves one recipe |
| POST | `/api/recipes` | Creates a new recipe with image upload |
| PUT | `/api/recipes/:id` | Updates an existing recipe |
| DELETE | `/api/recipes/:id` | Deletes a recipe |

---

## Project Structure

```text
cloudrecipe-cw2/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## How the Application Works

1. The user opens the CloudRecipe frontend website.
2. The frontend sends REST API requests to the backend hosted on Azure App Service.
3. The backend handles create, read, update, and delete operations.
4. Recipe metadata is stored in Azure Cosmos DB.
5. Uploaded recipe images are stored in Azure Blob Storage.
6. The image URL is saved in Cosmos DB with the recipe metadata.
7. Application Insights monitors the backend application.

---

## Environment Variables

The backend uses environment variables for Azure service connection details.

Required environment variables:

```text
PORT
COSMOS_ENDPOINT
COSMOS_KEY
COSMOS_DATABASE
COSMOS_CONTAINER
AZURE_STORAGE_CONNECTION_STRING
AZURE_STORAGE_CONTAINER
```

These values are configured in Azure App Service Environment Variables and are not hardcoded in the source code.

---

## Local Development

### Install dependencies

```bash
npm install
```

### Run backend locally

```bash
node server.js
```

### Local backend URL

```text
http://localhost:5050
```

---

## Deployment

### Backend Deployment

The backend is deployed to Azure App Service using GitHub Actions.

### Frontend Deployment

The frontend is deployed using Azure Storage Static Website through the `$web` container.

---

## Monitoring

Application Insights is used as an advanced Azure feature for:

- Monitoring backend performance
- Detecting failed requests
- Observing application health
- Supporting troubleshooting

---

## Coursework Demonstration

The CW2 video demonstration includes:

- Deployed frontend website
- Create recipe operation
- View/read recipe operation
- Update recipe operation
- Delete recipe operation
- Image upload functionality
- Azure App Service backend
- Azure Cosmos DB recipe metadata
- Azure Blob Storage uploaded images
- GitHub Actions CI/CD
- Application Insights monitoring

---

## Author

**Uzair Saif Ullah**
