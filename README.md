# Full Stack NestJS + React CRUD Application

אפליקציה מלאה עם CRUD לפוסטים, בנויה עם מיקרוסרוויסים, Docker ו-OpenShift.

## טכנולוגיות
- **Backend**: NestJS (TypeScript) - API Gateway + Items Microservice
- **Frontend**: React (TypeScript) + Vite
- **Database**: PostgreSQL
- **Microservices Communication**: TCP (NestJS Microservices)
- **Reverse Proxy**: Nginx
- **Containerization**: Docker + Docker Compose
- **Orchestration**: OpenShift (Kubernetes manifests)

## ארכיטקטורה

האפליקציה מורכבת מ-6 קונטיינרים:
- **PostgreSQL**: מסד הנתונים
- **Items Service**: מיקרוסרוויס שמנהל את הלוגיקה העסקית וחיבור למסד הנתונים
- **API Gateway**: שער HTTP שמקבל בקשות מהלקוח ומעביר למיקרוסרוויסים
- **Frontend**: אפליקציית React שרצה בדפדפן
- **Nginx**: פרוקסי הפוך שמפנה `/` ל-Frontend ו-`/api` ל-API Gateway

### זרימת הנתונים

```mermaid
graph TD
    A[User Browser] --> B[Nginx :8080]
    B --> C{Path}
    C -->| / | D[Frontend Container :4173]
    C -->| /api/* | E[API Gateway :3000]
    E --> F[Items Service :4001 via TCP]
    F --> G[PostgreSQL :5432]
    
    D --> H[Static Files]
    H --> I[HTML/CSS/JS]
    
    E --> J[REST API]
    J --> K[CRUD Operations]
    K --> L[Items Table]
```

### פירוט הקומפוננטים

#### 1. Frontend (React)
- **טכנולוגיה**: React 18 + TypeScript + Vite
- **תפקיד**: ממשק משתמש עם טופס ליצירת/עריכת/מחיקת פוסטים
- **שרת**: http-server (פורט 4173)
- **API Base**: `/api` (מופנה על ידי Nginx)

#### 2. Nginx
- **תפקיד**: פרוקסי הפוך
- **פורט**: 8080 (חיצוני)
- **הפניות**:
  - `http://localhost:8080/` → Frontend
  - `http://localhost:8080/api/` → API Gateway

#### 3. API Gateway (NestJS)
- **תפקיד**: שער כניסה ל-API
- **פורט**: 3000 (פנימי)
- **נתיבים**:
  - `GET /api/items` - רשימת כל הפוסטים
  - `GET /api/items/:id` - פוסט ספציפי
  - `POST /api/items` - יצירת פוסט חדש
  - `PUT /api/items/:id` - עדכון פוסט
  - `DELETE /api/items/:id` - מחיקת פוסט
- **תקשורת**: שולח בקשות TCP ל-Items Service

#### 4. Items Service (NestJS Microservice)
- **תפקיד**: לוגיקה עסקית וחיבור למסד נתונים
- **פורט**: 4001 (TCP)
- **טכנולוגיה**: TypeORM + PostgreSQL
- **פעולות**: CRUD על טבלת `items`

#### 5. PostgreSQL
- **פורט**: 5432
- **מסד נתונים**: ffapp
- **משתמש**: ffuser / ffpass
- **טבלה**: items (id, name, description, price, createdAt, updatedAt)

## התקנה והרצה

### דרישות מקדימות
- Node.js 20+
- Docker + Docker Compose

### שלבי הרצה
1. התקן תלותיות בכל התיקיות:
   ```bash
   cd backend/api-gateway && npm install
   cd ../items-service && npm install
   cd ../../frontend && npm install
   cd ..
   ```

2. הרץ עם Docker:
   ```bash
   docker compose up --build
   ```

3. פתח דפדפן: `http://localhost:8080`

### הרצה מקומית (ללא Docker)
1. התקן PostgreSQL מקומי או הרץ קונטיינר:
   ```bash
   docker run -p 5432:5432 -e POSTGRES_DB=ffapp -e POSTGRES_USER=ffuser -e POSTGRES_PASSWORD=ffpass postgres:15
   ```

2. הרץ את השירותים:
   ```bash
   cd backend/items-service && npm run start:dev
   cd ../api-gateway && npm run start:dev
   cd ../../frontend && npm run dev
   ```

3. פתח: `http://localhost:4173`

## API Documentation

### Items API
- **Base URL**: `/api/items`

#### Get All Items
```http
GET /api/items
```

#### Get Item by ID
```http
GET /api/items/:id
```

#### Create Item
```http
POST /api/items
Content-Type: application/json

{
  "name": "Item Name",
  "description": "Optional description",
  "price": 99.99
}
```

#### Update Item
```http
PUT /api/items/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "price": 149.99
}
```

#### Delete Item
```http
DELETE /api/items/:id
```

## מבנה הקבצים

```
ff/
├── backend/
│   ├── api-gateway/          # NestJS HTTP Gateway
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   └── items/
│   │   └── Dockerfile
│   └── items-service/        # NestJS Microservice
│       ├── src/
│       │   ├── main.ts
│       │   ├── app.module.ts
│       │   ├── items/
│       │   │   ├── item.entity.ts
│       │   │   ├── items.service.ts
│       │   │   └── items.controller.ts
│       └── Dockerfile
├── frontend/                 # React App
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── api.ts
│   │   └── types.ts
│   ├── index.html
│   └── Dockerfile
├── nginx/
│   └── nginx.conf            # Reverse Proxy Config
├── openshift/                # Kubernetes Manifests
│   ├── postgres-deployment.yaml
│   ├── api-gateway-deployment.yaml
│   ├── items-service-deployment.yaml
│   ├── frontend-deployment.yaml
│   ├── nginx-deployment.yaml
│   └── nginx-configmap.yaml
├── docker-compose.yml        # Local Development
└── README.md
```

## OpenShift Deployment

העלה את התמונות ל-registry והרץ:

```bash
oc apply -f openshift/postgres-deployment.yaml
oc apply -f openshift/items-service-deployment.yaml
oc apply -f openshift/api-gateway-deployment.yaml
oc apply -f openshift/frontend-deployment.yaml
oc apply -f openshift/nginx-configmap.yaml
oc apply -f openshift/nginx-deployment.yaml
```

## פתרון בעיות

### שגיאת חיבור למסד נתונים
- וודא ש-PostgreSQL רץ
- בדוק משתני סביבה ב-docker-compose.yml

### שגיאת 500 ב-API
- בדוק לוגים: `docker compose logs api-gateway items-service`
- וודא ש-Items Service מקשיב על 0.0.0.0:4001

### Nginx מציג דף ברירת מחדל
- בדוק שה-config נטען: `docker exec ff-nginx-1 cat /etc/nginx/conf.d/default.conf`
- רענן config: `docker exec ff-nginx-1 nginx -s reload`

### Frontend לא נטען
- בדוק ש-Frontend רץ: `docker compose logs frontend`
- וודא ש-Nginx מפנה נכון

## הערות
- הפרויקט משתמש ב-TypeORM עם synchronize=true (לפיתוח בלבד)
- Microservices מתקשרים ב-TCP דרך NestJS ClientsModule
- Frontend משתמש ב-http-server במקום Vite preview לצורך קונטיינרים
