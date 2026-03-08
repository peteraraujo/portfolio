# Peter Araujo Portfolio

Portfolio website built with Next.js and TypeScript. Displays projects and skills using a MySQL database.

## Tech Stack

*   **Framework:** Next.js 16 (App Router)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS
*   **Database:** MySQL
*   **ORM:** Prisma
*   **Animations:** Framer Motion
*   **Testing:** Jest, React Testing Library
*   **Security:** Google reCAPTCHA Enterprise

## Features

*   **Dynamic Routing:** Project details fetched from database.
*   **SEO:** Automatic Metadata and JSON-LD generation.
*   **Theming:** Light and dark mode support.
*   **Contact Form:** Server Actions with reCAPTCHA verification.
*   **UI:** Animated backgrounds and motion primitives.
*   **Testing:** Unit tests for components and utilities.

## Prerequisites

*   Node.js 18+
*   MySQL Database

## Setup & Development

1.  **Install dependencies**

    ```bash
    npm install
    ```

2.  **Environment Variables**

    Create a `.env` file in the root directory based on `.env.example`:

    ```env
    # Database Connection
    DATABASE_URL="mysql://user:password@host:port/database"
    
    # Docker Build (Optional)
    BUILD_DATABASE_URL="mysql://user:password@host:port/database"

    # Google reCAPTCHA Enterprise
    GCLOUD_PROJECT_ID="your-project-id"
    RECAPTCHA_ENTERPRISE_API_KEY="your-api-key"
    NEXT_PUBLIC_RECAPTCHA_SITE_KEY="your-site-key"
    ```

3.  **Run Development Server**

    ```bash
    npm run dev
    ```

    Access the site at [http://localhost:3000](http://localhost:3000).

## Testing
Run all test suits:

```bash
npm test
```

## Docker

There are three ways to build and run the Docker image:
1.  **Dockerfile:** Manual build using `docker build`.
2.  **Docker Compose:** Automated build using `docker-compose`.
3.  **Windows Script:** Automated build and save using `BuildAndSaveDockerImage.cmd`.

### 1. Dockerfile

**Build**

Requires build-time arguments for the database URL and reCAPTCHA site key.

```bash
docker build \
  --build-arg BUILD_DATABASE_URL="mysql://user:password@host:port/database" \
  --build-arg NEXT_PUBLIC_RECAPTCHA_SITE_KEY="your-site-key" \
  -t portfolio .
```

**Run**

```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="mysql://user:password@host:port/database" \
  -e GCLOUD_PROJECT_ID="your-project-id" \
  -e RECAPTCHA_ENTERPRISE_API_KEY="your-api-key" \
  -e NEXT_PUBLIC_RECAPTCHA_SITE_KEY="your-site-key" \
  portfolio
```

**Save Image**

```bash
docker save -o portfolio.tar portfolio
```

### 2. Docker Compose

Ensure your `.env` file is configured with `BUILD_DATABASE_URL` and `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`.

**Build**

```bash
docker-compose build
```

**Run**

```bash
docker-compose up
```

**Save Image**

```bash
docker save -o portfolio.tar portfolio:latest
```

### 3. Windows Helper Script

The `BuildAndSaveDockerImage.cmd` script automates the build and save process using `docker-compose`. It sets version tags and exports the image to a tar file in the `docker-output` directory.

**Usage**

Double-click the script or run from command line:

```cmd
BuildAndSaveDockerImage.cmd
```
