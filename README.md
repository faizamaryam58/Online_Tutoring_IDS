# Online Tutoring Platform Security - Database Intrusion Detection System

A lightweight Database Intrusion Detection System (IDS) for an online tutoring platform. It monitors database activity, detects suspicious behaviour, and shows alerts on a Flask security dashboard.

## Features
- SQL injection detection (Python `re` module)
- Brute force login detection (more than 3 failed attempts from one IP within 2 minutes)
- Unauthorized access detection for sensitive student and payment tables
- Privilege escalation detection (GRANT, REVOKE, CREATE ROLE, ALTER ROLE, role switching)
- Statistical anomaly detection (mean and standard deviation)
- PostgreSQL log monitoring
- Alert management with SQLite and a Flask dashboard

## Technologies
- Python 3.13
- PostgreSQL 19 and pgAdmin 4
- Flask, Flask-Login, Flask-WTF
- psycopg2-binary
- SQLite
- HTML, CSS, JavaScript, Bootstrap 5
- Git and GitHub

## Project Structure
```
Online_Tutoring_IDS
├── logs/
├── static/
│   ├── css/
│   └── js/
├── templates/
├── tests/
├── .gitignore
├── README.md
└── requirements.txt
```

## Setup
```
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## Project Status
Phase 01 (project setup) completed. Other phases are in progress.

## Author
Faiza Maryam