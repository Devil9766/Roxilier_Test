CREATE DATABASE `roxiliertest` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;


-- Users Table
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(60) DEFAULT NULL,
  `address` varchar(400) DEFAULT NULL,
  `password` varchar(16) DEFAULT NULL,
  `email` varchar(50) DEFAULT NULL,
  `role` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Stores Table (ON DELETE CASCADE to users)
CREATE TABLE `stores` (
  `store_id` int NOT NULL AUTO_INCREMENT,
  `store_name` varchar(60) DEFAULT NULL,
  `store_address` varchar(400) DEFAULT NULL,
  `owner_id` int DEFAULT NULL,
  PRIMARY KEY (`store_id`),
  KEY `owner_id` (`owner_id`),
  CONSTRAINT `stores_ibfk_1` 
    FOREIGN KEY (`owner_id`) REFERENCES `users` (`id`) 
    ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Ratings Table (ON DELETE CASCADE to stores and users)
CREATE TABLE `ratings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `store_id` int DEFAULT NULL,
  `user_id` int DEFAULT NULL,
  `rating` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `store_id` (`store_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `ratings_ibfk_1` 
    FOREIGN KEY (`store_id`) REFERENCES `stores` (`store_id`) 
    ON DELETE CASCADE,
  CONSTRAINT `ratings_ibfk_2` 
    FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) 
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
