# FederaCare System Architecture

## 1. High-Level Architecture

FederaCare follows a modular monolithic architecture with clear separation of concerns between the presentation layer, application layer, AI services, and data layer.

The system consists of the following primary components:

### Frontend Layer
A React-based web application that provides role-specific workspaces for Super Administrators, Hospital Administrators, Doctors, and Researchers.

### Application Layer
A FastAPI backend responsible for authentication, authorization, business logic, REST APIs, workflow orchestration, and communication between all system components.

### AI Layer
A dedicated machine learning engine responsible for federated learning, model aggregation, explainable AI, prediction services, model evaluation, and future AI extensions.

### Data Layer
A PostgreSQL database that stores users, hospitals, federated training metadata, AI models, predictions, notifications, audit logs, and platform configurations.

### Federated Learning Network
Multiple simulated healthcare institutions participate in collaborative model training while retaining local ownership of patient datasets. Only model parameters are exchanged with the central aggregation server.



## 2. Backend Module Architecture

The FastAPI backend is organized as a modular monolith. Each module encapsulates a specific business capability and communicates internally through clearly defined interfaces.

### Authentication Module
Responsible for authentication, authorization, JWT token management, and access control.

### User Management Module
Handles creation, modification, deletion, and role assignment of platform users.

### Hospital Management Module
Manages healthcare institutions, participation settings, and hospital-specific configurations.

### Federated Learning Module
Coordinates distributed model training, aggregation, training rounds, and algorithm execution.

### AI Prediction Module
Provides prediction services, confidence estimation, and Explainable AI outputs.

### Analytics Module
Generates dashboards, performance reports, visualizations, and operational metrics.

### Security Module
Implements audit logging, malicious update detection, secure aggregation support, and platform security monitoring.

### Notification Module
Delivers system notifications, training alerts, deployment updates, and security warnings.

### Model Registry Module
Maintains model versioning, deployment history, rollback support, and performance comparison.