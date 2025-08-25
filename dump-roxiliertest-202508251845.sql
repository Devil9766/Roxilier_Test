-- MySQL dump 10.13  Distrib 8.0.19, for Win64 (x86_64)
--
-- Host: localhost    Database: roxiliertest
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `ratings`
--

DROP TABLE IF EXISTS `ratings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ratings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `store_id` int DEFAULT NULL,
  `user_id` int DEFAULT NULL,
  `rating` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ratings_ibfk_1` (`store_id`),
  KEY `ratings_ibfk_2` (`user_id`),
  CONSTRAINT `ratings_ibfk_1` FOREIGN KEY (`store_id`) REFERENCES `stores` (`store_id`) ON DELETE CASCADE,
  CONSTRAINT `ratings_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=51 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ratings`
--

LOCK TABLES `ratings` WRITE;
/*!40000 ALTER TABLE `ratings` DISABLE KEYS */;
INSERT INTO `ratings` VALUES (1,1,1,5,'2025-08-25 12:24:13'),(2,1,2,4,'2025-08-25 12:24:13'),(5,2,5,4,'2025-08-25 12:24:13'),(6,2,6,5,'2025-08-25 12:24:13'),(8,3,8,4,'2025-08-25 12:24:13'),(9,3,9,5,'2025-08-25 12:24:13'),(10,4,10,5,'2025-08-25 12:24:13'),(11,4,11,4,'2025-08-25 12:24:13'),(12,5,12,4,'2025-08-25 12:24:13'),(13,5,13,4,'2025-08-25 12:24:13'),(15,6,15,4,'2025-08-25 12:24:13'),(16,6,16,5,'2025-08-25 12:24:13'),(17,7,17,4,'2025-08-25 12:24:13'),(19,8,19,5,'2025-08-25 12:24:13'),(20,8,20,4,'2025-08-25 12:24:13'),(21,9,1,4,'2025-08-25 12:24:13'),(22,9,2,5,'2025-08-25 12:24:13'),(25,10,5,5,'2025-08-25 12:24:13'),(26,10,6,4,'2025-08-25 12:24:13'),(28,2,8,5,'2025-08-25 12:24:13'),(29,3,9,5,'2025-08-25 12:24:13'),(30,4,10,4,'2025-08-25 12:24:13'),(31,5,11,5,'2025-08-25 12:24:13'),(32,6,12,4,'2025-08-25 12:24:13'),(33,7,13,5,'2025-08-25 12:24:13'),(35,9,15,4,'2025-08-25 12:24:13'),(36,10,16,5,'2025-08-25 12:24:13'),(37,1,17,4,'2025-08-25 12:24:13'),(39,3,19,5,'2025-08-25 12:24:13'),(40,4,20,4,'2025-08-25 12:24:13'),(41,5,1,4,'2025-08-25 12:24:13'),(42,6,2,5,'2025-08-25 12:24:13'),(45,9,5,5,'2025-08-25 12:24:13'),(46,10,6,5,'2025-08-25 12:24:13'),(47,1,8,4,'2025-08-25 12:24:13'),(48,2,9,4,'2025-08-25 12:24:13'),(49,3,10,5,'2025-08-25 12:24:13'),(50,4,11,4,'2025-08-25 12:24:13');
/*!40000 ALTER TABLE `ratings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `stores`
--

DROP TABLE IF EXISTS `stores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `stores` (
  `store_id` int NOT NULL AUTO_INCREMENT,
  `store_name` varchar(60) DEFAULT NULL,
  `store_address` varchar(400) DEFAULT NULL,
  `owner_id` int DEFAULT NULL,
  PRIMARY KEY (`store_id`),
  KEY `stores_ibfk_1` (`owner_id`),
  CONSTRAINT `stores_ibfk_1` FOREIGN KEY (`owner_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stores`
--

LOCK TABLES `stores` WRITE;
/*!40000 ALTER TABLE `stores` DISABLE KEYS */;
INSERT INTO `stores` VALUES (1,'Salon Bliss','123 Fashion Ave, New York, NY',2),(2,'Glamour Hub','456 Sunset Blvd, Los Angeles, CA',6),(3,'Style Studio','789 Michigan Ave, Chicago, IL',9),(4,'Luxury Looks','101 Main St, Houston, TX',12),(5,'Urban Glow','202 Central Ave, Phoenix, AZ',15),(6,'Chic Cuts','303 Market St, Philadelphia, PA',19),(7,'Elite Styles','404 Broadway St, San Antonio, TX',2),(8,'Radiance Room','505 Harbor Dr, San Diego, CA',6),(9,'Glow & Go','606 Elm St, Dallas, TX',9),(10,'The Hair Loft','707 Santana Row, San Jose, CA',15);
/*!40000 ALTER TABLE `stores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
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
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'John Doe','123 Main St, New York','hashed_1','john@example.com','user','2025-08-25 12:20:19'),(2,'Jane Smith','456 Park Ave, Los Angeles','hashed_2','jane@example.com','owner','2025-08-25 12:20:19'),(5,'Charlie Lee','202 Oak St, Phoenix','hashed_5','charlie@example.com','user','2025-08-25 12:20:19'),(6,'Diana King','303 Maple St, Philadelphia','hashed_6','diana@example.com','owner','2025-08-25 12:20:19'),(8,'Fiona Black','505 Cedar St, San Diego','hashed_8','fiona@example.com','user','2025-08-25 12:20:19'),(9,'George Adams','606 Spruce St, Dallas','hashed_9','george@example.com','owner','2025-08-25 12:20:19'),(10,'Hannah Clark','707 Walnut St, San Jose','hashed_10','hannah@example.com','user','2025-08-25 12:20:19'),(11,'Ian Scott','808 Cherry St, Austin','hashed_11','ian@example.com','user','2025-08-25 12:20:19'),(12,'Jackie Green','909 Ash St, Miami','hashed_12','jackie@example.com','owner','2025-08-25 12:20:19'),(13,'Kyle Lopez','1010 Elm St, Seattle','hashed_13','kyle@example.com','user','2025-08-25 12:20:19'),(15,'Mike Turner','1212 Palm St, Boston','hashed_15','mike@example.com','owner','2025-08-25 12:20:19'),(16,'Nina Carter','1313 Oak St, Atlanta','hashed_16','nina@example.com','user','2025-08-25 12:20:19'),(17,'Oscar Price','1414 Cedar St, Orlando','hashed_17','oscar@example.com','user','2025-08-25 12:20:19'),(19,'Quinn Morris','1616 Spruce St, Portland','hashed_19','quinn@example.com','owner','2025-08-25 12:20:19'),(20,'Rachel Evans','1717 Walnut St, San Francisco','hashed_20','rachel@example.com','user','2025-08-25 12:20:19');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'roxiliertest'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-25 18:45:34
