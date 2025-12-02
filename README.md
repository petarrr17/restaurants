## Project description

I dockerized the application to work with real data and have a full experience.

This solution maintains the following task-based inference rules:
- There is no limit to how many reservations can be made in the same restaurant at the same time.
- openHour and closeHour are always on the same day

## Optional Tasks

1. Add validation rule -- DONE
2. Custom GraphQL scalar -- I didn't have time to implement it.
3. Strict Typescript -- DONE
4. Field Resolver -- DONE
5. Authentication/Authorization -- I implemented authentication but as a separate module that is not connected to graphQL because I used some code I wrote before,adapted it to use mongoose so I didn't have time to adapt it to graphQL too.I also added Authorization, but I didn't have time to map roles to permissions, so I made it work with roles only.
6. Tests -- DONE

## Pre-start steps

- Create env file from ".env.sample" in the root of the project.You can use the same values ​​as in the sample file.

- Run : npm install

## Start project

docker compose up

## Run tests

Run this when docker is not started

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

```

## Endpoints

GraphQL endpoint:
http://localhost:4001/graphql

Auth endpoints:

register:
POST http://localhost:4001/api/auth/register
```bash
{
    "email":"email@gmail.com",
    "password":"pass123",
    "role":"Operator"
}
```

login:
POST http://localhost:4001/api/auth/login
```bash
{
    "email":"email@gmail.com",
    "password":"pass123"
}
```

me:
GET http://localhost:4001/api/auth/me

logout:
GET http://localhost:4001/api/auth/logout

admin-only endpoint:
GET http://localhost:4001/api/auth/admin-only

operator-free endpoint:
GET http://localhost:4001/api/auth/operator-free