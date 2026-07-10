# FederaCare Database Design

## Core Entities

The Version 1.0 database consists of the following primary entities:

- Users
- Hospitals
- Training Rounds
- AI Models
- Predictions
- Notifications
- Audit Logs
- Security Events
- Hospital Participation
- Model Registry

## Entity Relationships

- One Hospital can have multiple Users.
- One User belongs to one Hospital.
- One User can generate multiple Predictions.
- One User can receive multiple Notifications.
- One Training Round involves multiple Hospitals.
- One Hospital participates in multiple Training Rounds.
- One Training Round produces one Global Model.
- One Model can have multiple evaluation records.
- One Model Registry maintains multiple deployed model versions.