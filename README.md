# Enterprise Order Processing Platform - Artemis + Service Discovery

Kafka has been removed. This project uses ActiveMQ Artemis for messaging and Eureka for service discovery.

## Includes
- Spring Boot 3.x microservices
- Spring Cloud Gateway
- Eureka service-registry
- ActiveMQ Artemis JMS messaging
- PostgreSQL per service
- Redis for gateway/idempotency-ready setup
- Docker Compose
- Nginx load balancer
- Discovery-aware service-to-service calling using @LoadBalanced RestTemplate

## Run
```bash
mvn clean install -DskipTests
docker compose up --build
```

## URLs
- Nginx: http://localhost
- Gateway: http://localhost:8080
- Eureka: http://localhost:8761
- Artemis Console: http://localhost:8161

## Service discovery API call example
Order service calls customer service before creating order:
```java
restTemplate.exchange("http://customer-service/api/v1/customers/{id}/validate", HttpMethod.GET, entity, ApiResponse.class, vars);
```
Because the RestTemplate bean is annotated with @LoadBalanced, customer-service is resolved from Eureka.


## Angular Frontend

This project now includes `enterprise-ui`, an Angular 13 application for testing all available APIs through the API Gateway.

Run everything:

```bash
mvn clean install -DskipTests
docker compose up --build
```

Open:

```text
Angular UI: http://localhost:4200
Gateway:    http://localhost:8080
Eureka:     http://localhost:8761
Artemis:    http://localhost:8161
```
