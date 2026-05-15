-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: insurance_company
-- ------------------------------------------------------
-- Server version	8.0.44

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
-- Current Database: `insurance_company`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `insurance_company` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `insurance_company`;

--
-- Table structure for table `claim`
--

DROP TABLE IF EXISTS `claim`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `claim` (
  `claim_id` int NOT NULL AUTO_INCREMENT,
  `service_id` int NOT NULL,
  `claim_date` date NOT NULL,
  `claim_status` varchar(50) DEFAULT 'Открыто',
  `description` text,
  PRIMARY KEY (`claim_id`),
  KEY `service_id` (`service_id`),
  CONSTRAINT `claim_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `insurance_service` (`service_id`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `claim`
--

LOCK TABLES `claim` WRITE;
/*!40000 ALTER TABLE `claim` DISABLE KEYS */;
INSERT INTO `claim` VALUES (1,1,'2024-02-10','В процессе','Столкновение на парковке, поврежден передний бампер и фара'),(2,4,'2023-07-12','Закрыто','Повреждение крыши дома градом'),(3,6,'2023-11-20','Закрыто','Поломка гидравлики экскаватора'),(4,7,'2024-01-05','Закрыто','ДТП на круговом движении'),(5,7,'2024-03-10','Закрыт','Повреждение буровой установки в процессе работы');
/*!40000 ALTER TABLE `claim` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `client`
--

DROP TABLE IF EXISTS `client`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `client` (
  `client_id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(255) NOT NULL,
  `join_date` date NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `email` varchar(120) NOT NULL,
  `user_id` int DEFAULT NULL,
  PRIMARY KEY (`client_id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `unique_user_id` (`user_id`),
  CONSTRAINT `fk_client_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `client`
--

LOCK TABLES `client` WRITE;
/*!40000 ALTER TABLE `client` DISABLE KEYS */;
INSERT INTO `client` VALUES (1,'Иванов Иван Иванович','2023-01-15','г. Минск, ул. Коласа, 10','ivanov@mail.com',2),(2,'ООО АвтоТранс','2023-05-20','г. Минск, пр. Независимости, 99','office@autotrans.by',NULL),(3,'Петров Петр Петрович','2023-02-10','г. Брест, ул. Советская, 4','petrov@gmail.com',NULL),(4,'Сидоров Алексей Николаевич','2023-03-05','г. Гомель, ул. Барыкина, 120','sidorov_alex@mail.ru',NULL),(5,'Козлова Мария Викторовна','2023-04-12','г. Минск, пр. Победителей, 15','m.kozlova@list.ru',NULL),(6,'ЗАО БелСтройИнвест','2023-05-20','г. Минск, ул. Филимонова, 25','info@bsi.by',NULL),(7,'Смирнов Игорь Олегович','2023-06-01','г. Гродно, ул. Ожешко, 2','smirnov_i@yandex.ru',NULL),(8,'Васильев Дмитрий Сергеевич','2023-07-15','г. Витебск, ул. Ленина, 45','vas_dima@mail.ru',NULL),(9,'ОДО ЛогистикГрупп','2023-08-10','г. Могилев, ул. Мира, 30','logistics@tut.by',NULL),(10,'Павлова Елена Игоревна','2023-09-05','г. Минск, ул. Немига, 3','pavlova_elena@gmail.com',NULL),(11,'ИП Григорьев А.А.','2023-10-12','г. Полоцк, ул. Юбилейная, 8','grigoriev_ip@gmail.com',NULL),(12,'Кузнецов Артем Дмитриевич','2023-11-20','г. Минск, ул. Сурганова, 50','kuznetsov_art@list.ru',NULL),(13,'Морозова Ольга Сергеевна','2023-12-01','г. Брест, ул. Московская, 200','morozova_o@mail.ru',NULL),(14,'ООО ТехноПром','2024-01-10','г. Солигорск, ул. К.Маркса, 15','technoprom@soligorsk.by',NULL),(15,'Волков Антон Павлович','2024-02-15','г. Минск, ул. Притыцкого, 80','volkov_a@gmail.com',NULL),(16,'Сидоров Сидор Сидорович','2024-04-01','г. Гомель, ул. Советская, 5','sidorov_sidor@mail.ru',NULL);
/*!40000 ALTER TABLE `client` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `expertise`
--

DROP TABLE IF EXISTS `expertise`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `expertise` (
  `expertise_id` int NOT NULL AUTO_INCREMENT,
  `claim_id` int NOT NULL,
  `expertise_date` date NOT NULL,
  `expertise_info` text,
  `total_amount` decimal(15,2) NOT NULL,
  PRIMARY KEY (`expertise_id`),
  KEY `claim_id` (`claim_id`),
  CONSTRAINT `expertise_ibfk_1` FOREIGN KEY (`claim_id`) REFERENCES `claim` (`claim_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `expertise`
--

LOCK TABLES `expertise` WRITE;
/*!40000 ALTER TABLE `expertise` DISABLE KEYS */;
INSERT INTO `expertise` VALUES (1,1,'2024-02-12','Замена бампера, замена фары, покраска.',8500.00),(2,2,'2023-07-15','Замена 15 листов шифера',4200.00),(3,3,'2023-11-25','Замена гидроцилиндра',12500.00),(4,4,'2024-01-10','Замена переднего крыла и покраска',3100.00);
/*!40000 ALTER TABLE `expertise` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `insurance_service`
--

DROP TABLE IF EXISTS `insurance_service`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `insurance_service` (
  `service_id` int NOT NULL AUTO_INCREMENT,
  `policy_id` int NOT NULL,
  `object_id` int NOT NULL,
  `service_name` varchar(255) NOT NULL,
  `cost` decimal(15,2) NOT NULL,
  PRIMARY KEY (`service_id`),
  KEY `policy_id` (`policy_id`),
  KEY `object_id` (`object_id`),
  CONSTRAINT `insurance_service_ibfk_1` FOREIGN KEY (`policy_id`) REFERENCES `policy` (`policy_id`) ON DELETE CASCADE,
  CONSTRAINT `insurance_service_ibfk_2` FOREIGN KEY (`object_id`) REFERENCES `insured_object` (`object_id`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `insurance_service`
--

LOCK TABLES `insurance_service` WRITE;
/*!40000 ALTER TABLE `insurance_service` DISABLE KEYS */;
INSERT INTO `insurance_service` VALUES (1,1,1,'КАСКО (Ущерб)',1137.15),(2,1,2,'Защита имущества (Пожар)',495.00),(3,2,3,'Страхование ответственности перевозчика',3000.00),(4,3,4,'КАСКО (Полное)',1326.68),(5,4,5,'Страхование загородной недвижимости',600.00),(6,5,6,'Страхование коммерческой недвижимости',2500.00),(7,6,7,'Страхование спецтехники',1800.00),(8,7,8,'КАСКО (Ущерб)',1042.39),(9,8,9,'Страхование офиса',900.00),(10,9,10,'Страхование грузов (CMR)',3500.00),(11,10,11,'Страхование грузов',3200.00),(12,11,12,'Страхование IT-оборудования',1500.00),(13,12,13,'КАСКО (Электромобиль)',1895.25),(14,13,14,'Страхование торговых площадей',1200.00),(15,14,15,'Страхование спецтехники',2200.00),(16,15,4,'Гражданская ответственность',300.00),(17,16,17,'ОСАГО',385.00);
/*!40000 ALTER TABLE `insurance_service` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `insured_object`
--

DROP TABLE IF EXISTS `insured_object`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `insured_object` (
  `object_id` int NOT NULL AUTO_INCREMENT,
  `object_type` varchar(100) NOT NULL,
  `description` text,
  PRIMARY KEY (`object_id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `insured_object`
--

LOCK TABLES `insured_object` WRITE;
/*!40000 ALTER TABLE `insured_object` DISABLE KEYS */;
INSERT INTO `insured_object` VALUES (1,'Легковой авто','Audi A6, 2020 г.в., VIN: XYZ123456789'),(2,'Недвижимость','Квартира, г. Минск, ул. Ленина, 5, кв. 40'),(3,'Грузовой авто','MAZ 555, 2018 г.в., VIN: MAZ987654321'),(4,'Легковой авто','Mercedes E-Class, 2021, VIN: MER334455667'),(5,'Легковой авто','VW Golf, 2019, VIN: VWG778899001'),(6,'Недвижимость','Дачный дом, Минская обл., д. Раубичи, уч. 45'),(7,'Недвижимость','Складское помещение, г. Минск, ул. Промышленная, 10'),(8,'Спецтехника','Экскаватор JCB 4CX, 2022, Рег.номер: 5544-AC'),(9,'Легковой авто','Skoda Octavia, 2022, VIN: SKO112233445'),(10,'Недвижимость','Офис 402, г. Минск, ул. Ольшевского, 24'),(11,'Грузовой авто','Volvo FH16, 2020, VIN: VOL887766554'),(12,'Грузовой авто','Scania R500, 2021, VIN: SCA556677889'),(13,'Электроника','Серверное оборудование Dell PowerEdge R750'),(14,'Легковой авто','Tesla Model 3, 2023, VIN: TSL009988776'),(15,'Недвижимость','Торговый павильон, г. Гродно, рынок Южный'),(16,'Спецтехника','Бульдозер CAT D6, 2019, Рег.номер: 2211-BI'),(17,'Легковой авто','Lada Vesta, 2022, VIN: LAD9988776655');
/*!40000 ALTER TABLE `insured_object` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payment`
--

DROP TABLE IF EXISTS `payment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payment` (
  `payment_id` int NOT NULL AUTO_INCREMENT,
  `policy_id` int NOT NULL,
  `payment_date` date NOT NULL,
  `payment_amount` decimal(15,2) NOT NULL,
  PRIMARY KEY (`payment_id`),
  KEY `policy_id` (`policy_id`),
  CONSTRAINT `payment_ibfk_1` FOREIGN KEY (`policy_id`) REFERENCES `policy` (`policy_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payment`
--

LOCK TABLES `payment` WRITE;
/*!40000 ALTER TABLE `payment` DISABLE KEYS */;
INSERT INTO `payment` VALUES (1,1,'2023-10-01',1650.00),(2,3,'2023-03-01',1400.00),(3,4,'2023-04-01',600.00),(4,5,'2023-06-10',2500.00),(5,6,'2023-08-01',1800.00),(6,7,'2023-09-01',1100.00),(7,8,'2023-10-15',900.00),(8,9,'2023-11-01',3500.00),(9,10,'2024-01-01',3200.00),(10,11,'2024-01-20',1500.00),(11,12,'2024-02-01',2000.00),(12,13,'2024-02-10',1200.00),(13,14,'2024-03-01',2200.00),(14,15,'2024-03-15',300.00),(15,16,'2024-04-10',350.00);
/*!40000 ALTER TABLE `payment` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payout`
--

DROP TABLE IF EXISTS `payout`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payout` (
  `payout_id` int NOT NULL AUTO_INCREMENT,
  `expertise_id` int NOT NULL,
  `provider_id` int NOT NULL,
  `payout_amount` decimal(15,2) NOT NULL,
  `payout_date` date NOT NULL,
  `payout_type` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`payout_id`),
  KEY `expertise_id` (`expertise_id`),
  KEY `provider_id` (`provider_id`),
  CONSTRAINT `payout_ibfk_1` FOREIGN KEY (`expertise_id`) REFERENCES `expertise` (`expertise_id`) ON DELETE RESTRICT,
  CONSTRAINT `payout_ibfk_2` FOREIGN KEY (`provider_id`) REFERENCES `provider` (`provider_id`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payout`
--

LOCK TABLES `payout` WRITE;
/*!40000 ALTER TABLE `payout` DISABLE KEYS */;
INSERT INTO `payout` VALUES (1,1,1,7000.00,'2024-02-20','Оплата услуг ремонта'),(2,1,2,1500.00,'2024-02-20','Денежная выплата'),(3,2,4,4200.00,'2023-07-20','service'),(4,3,5,12500.00,'2023-12-05','service'),(5,4,3,3100.00,'2024-01-15','service');
/*!40000 ALTER TABLE `payout` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `policy`
--

DROP TABLE IF EXISTS `policy`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `policy` (
  `policy_id` int NOT NULL AUTO_INCREMENT,
  `client_id` int NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `status` enum('active','expired','cancelled') DEFAULT 'active',
  PRIMARY KEY (`policy_id`),
  KEY `client_id` (`client_id`),
  CONSTRAINT `policy_ibfk_1` FOREIGN KEY (`client_id`) REFERENCES `client` (`client_id`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `policy`
--

LOCK TABLES `policy` WRITE;
/*!40000 ALTER TABLE `policy` DISABLE KEYS */;
INSERT INTO `policy` VALUES (1,1,'2023-10-01','2024-10-01','active'),(2,2,'2023-06-01','2024-06-01','active'),(3,3,'2023-03-01','2024-03-01','expired'),(4,4,'2023-04-01','2024-04-01','expired'),(5,5,'2023-06-10','2024-06-10','active'),(6,6,'2023-08-01','2024-08-01','active'),(7,7,'2023-09-01','2024-09-01','active'),(8,8,'2023-10-15','2024-10-15','active'),(9,9,'2023-11-01','2024-11-01','active'),(10,10,'2024-01-01','2025-01-01','active'),(11,11,'2024-01-20','2025-01-20','active'),(12,12,'2024-02-01','2025-02-01','active'),(13,13,'2024-02-10','2025-02-10','active'),(14,14,'2024-03-01','2025-03-01','active'),(15,15,'2024-03-15','2025-03-15','active'),(16,16,'2024-04-05','2025-04-05','active');
/*!40000 ALTER TABLE `policy` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `provider`
--

DROP TABLE IF EXISTS `provider`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `provider` (
  `provider_id` int NOT NULL AUTO_INCREMENT,
  `provider_name` varchar(255) NOT NULL,
  `provider_license` varchar(100) DEFAULT NULL,
  `provider_type` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`provider_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `provider`
--

LOCK TABLES `provider` WRITE;
/*!40000 ALTER TABLE `provider` DISABLE KEYS */;
INSERT INTO `provider` VALUES (1,'СТО АвтоМир','ЛИЦ-00123','Ремонт авто'),(2,'Страховая Компания',NULL,'Денежная компенсация'),(3,'ООО КровляМаркет','ЛИЦ-778','Ремонт зданий'),(4,'ГидроМастерСервис','ЛИЦ-990','Ремонт спецтехники'),(5,'МедЦентр \"Здоровье\"','ЛИЦ-443','Медицина');
/*!40000 ALTER TABLE `provider` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` varchar(20) NOT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (1,'admin','$2a$11$/JG5X3U3zt6Y2F6RfcrCCuPT9fRhKOb//Xu3.ciYM.7iFWwMyyG2W','admin'),(2,'ivanov','$2a$11$uAGpoDeoZyu9qExXW2hQLOmLiXGGZlYLyBvTaZ2faETs0asAmS74.','Client');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-15 12:55:54
