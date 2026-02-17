# NEWSAPP BACKEND
<p align="center">
  News app backend using Nest js framework for building scalable backend
</p>

## TECH STACK
### Technology :
- Typescript
- NestJS (Framework)
- Postgresql (Database)
- Node v22.12.0

### Library :
- <a href="https://www.npmjs.com/package/@nestjs/typeorm">typeorm (orm database)</a>
- <a href="https://www.npmjs.com/package/typeorm-naming-strategies">typeorm-naming-strategies (type orm naming field using `snake_case`)</a>
- <a href="https://www.npmjs.com/package/argon2">argon2 (hashing password value)</a>
- <a href="https://www.npmjs.com/package/ioredis">ioredis (redis)</a>
- <a href="">@nestjs/swagger (documentation integration api with swagger)</a>


## DATABASE RELATION DIAGRAM
``` COMING SOON ```

## STRUCTURE CODE
```
src/
├── controllers/ # Controller to routing connect to service
├── dto/  # Data Transfer Objects for request validation
├── entities/ # Structure data of table
├── helpers/ # Shared helpers (logger, response, transaction, validators)
├── modules/ # Modules feature
├── providers/ # Data-access providers interacting with persistence layer
├── services/ # Business logic and orchestration
├── strategies/ etc
└── main.ts # NestJS bootstrap entry point
```
