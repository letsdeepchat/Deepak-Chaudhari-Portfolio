# About Me

Hi, I’m **@letsdeepchat**, a backend developer passionate about building robust and scalable web applications using **Python**, **FastAPI**, and **PostgreSQL**. I enjoy crafting efficient APIs, architecting clean backend services, and working with databases to deliver performant, data-driven solutions.

## What I’m Working On

I’m currently focused on:

- Developing production-ready APIs using FastAPI  
- Implementing secure authentication flows with JWT  
- Integrating third-party services like **Masters India GST APIs**  
- Containerizing applications using **Docker**  
- Managing asynchronous tasks and optimizing database interactions  

## What I Aim to Achieve

| Category           | Example Task                                       |
| ------------------ | -------------------------------------------------- |
| **Feature Design** | Lead design of GSTR1 ingestion & validation engine |
| **API Dev**        | Build secure, paginated invoice search API         |
| **DB**             | Optimize invoice summary query with joins          |
| **Auth**           | Implement OAuth2 flow with refresh tokens          |
| **Testing**        | Set up DB mocks and coverage thresholds            |
| **Deployment**     | Dockerize FastAPI + set up CI on merge             |
| **Observability**  | Add structured logging and Prometheus metrics      |
| **Team**           | Review PRs, write documentation for API usage      |

## Open to Collaborate

I’m interested in collaborating on:

- FastAPI or Flask-based API systems  
- Projects that require tight database integrations (PostgreSQL or MySQL, MongoDB)  
- Systems involving financial workflows, APIs, and automation  
- Open source contributions in the Python ecosystem  

## How to Reach Me

You can connect via:

- GitHub: [@letsdeepchat](https://github.com/letsdeepchat)  
- Email: deepakchaudhari705@gmail.com - Reach out via issues or project discussions on GitHub  

## My Favourite Quote

> **"The real skill is: knowing what to ask, how to fix, and how to apply."** - Modi Ji 🤪😂

<img width="460" height="460" alt="image" src="https://github.com/user-attachments/assets/ba483dd1-f53f-422c-9f07-2a9a934e53f9" />


## Running the site

```bash
npm install
npm run dev     # http://localhost:9003
npm run build
```

All page content (experience, projects, skills, certifications, articles) lives in `src/content/profile.ts`.

### Deploying on Vercel

Import the repository in Vercel (framework preset: Next.js) and add these environment variables:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend key used by the contact form (`/api/send`) |
| `CONTACT_TO_EMAIL` | Optional. Inbox that receives contact messages |
| `NEXT_PUBLIC_SITE_URL` | Optional. Public URL used for social preview images |
