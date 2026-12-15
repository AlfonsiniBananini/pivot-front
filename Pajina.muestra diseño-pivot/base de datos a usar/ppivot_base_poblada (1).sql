CREATE DATABASE  IF NOT EXISTS `pivot_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `pivot_db`;
-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: pivot_db
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `amenidades`
--

DROP TABLE IF EXISTS `amenidades`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `amenidades` (
  `id_amenidad` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `icono` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id_amenidad`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `amenidades`
--

LOCK TABLES `amenidades` WRITE;
/*!40000 ALTER TABLE `amenidades` DISABLE KEYS */;
INSERT INTO `amenidades` VALUES (1,'WiFi','wifi'),(2,'Alberca','waves'),(3,'Pet Friendly','paw'),(4,'Estacionamiento','car');
/*!40000 ALTER TABLE `amenidades` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_amenidades_after_insert` AFTER INSERT ON `amenidades` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'amenidades',
        NEW.id_amenidad,
        NULL,
        JSON_OBJECT('id_amenidad', NEW.id_amenidad, 'nombre', NEW.nombre, 'icono', NEW.icono)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_amenidades_after_update` AFTER UPDATE ON `amenidades` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'amenidades',
        NEW.id_amenidad,
        JSON_OBJECT('id_amenidad', OLD.id_amenidad, 'nombre', OLD.nombre, 'icono', OLD.icono),
        JSON_OBJECT('id_amenidad', NEW.id_amenidad, 'nombre', NEW.nombre, 'icono', NEW.icono)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_amenidades_after_delete` AFTER DELETE ON `amenidades` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'amenidades',
        OLD.id_amenidad,
        JSON_OBJECT('id_amenidad', OLD.id_amenidad, 'nombre', OLD.nombre, 'icono', OLD.icono),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `auditoria_logs`
--

DROP TABLE IF EXISTS `auditoria_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auditoria_logs` (
  `id_log` bigint NOT NULL AUTO_INCREMENT,
  `id_usuario` int DEFAULT NULL,
  `usuario_nombre` varchar(100) DEFAULT NULL,
  `accion` varchar(20) NOT NULL,
  `nombre_tabla` varchar(50) NOT NULL,
  `record_id` int NOT NULL,
  `datos_anteriores` json DEFAULT NULL,
  `datos_nuevos` json DEFAULT NULL,
  `fecha_accion` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_log`),
  KEY `id_usuario` (`id_usuario`),
  CONSTRAINT `auditoria_logs_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=67 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auditoria_logs`
--

LOCK TABLES `auditoria_logs` WRITE;
/*!40000 ALTER TABLE `auditoria_logs` DISABLE KEYS */;
INSERT INTO `auditoria_logs` VALUES (4,1,'Panecitow','INSERT','negocios',14,NULL,'{\"slug\": \"hotel-villa-de-cortes\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 14, \"id_usuario\": 2, \"descripcion\": \"Hotel cómodo y céntrico, a unos pasos del zócalo de Xicotepec.\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27650000, \"ubicacion_lon\": -97.95700000, \"nombre_negocio\": \"Hotel Villa de Cortés\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(5,1,'Panecitow','INSERT','hoteles',14,NULL,'{\"estrellas\": 5, \"id_negocio\": 14, \"hora_check_in\": \"15:00:00.000000\", \"hora_check_out\": \"12:00:00.000000\", \"abierto_24_horas\": 0, \"precio_por_noche\": 1200.00}','2026-12-12 21:13:25'),(6,1,'Panecitow','INSERT','negocios',15,NULL,'{\"slug\": \"hotel-fontana\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 15, \"id_usuario\": 2, \"descripcion\": \"Ubicado en el corazón del pueblo, ideal para salir a caminar y disfrutar del café local.\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27900000, \"ubicacion_lon\": -97.95400000, \"nombre_negocio\": \"Hotel Fontana\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(7,1,'Panecitow','INSERT','hoteles',15,NULL,'{\"estrellas\": 4, \"id_negocio\": 15, \"hora_check_in\": \"15:00:00.000000\", \"hora_check_out\": \"12:00:00.000000\", \"abierto_24_horas\": 0, \"precio_por_noche\": 900.00}','2026-12-12 21:13:25'),(8,1,'Panecitow','INSERT','negocios',16,NULL,'{\"slug\": \"hotel-plaza-san-carlos\", \"estado\": \"aprobado\", \"direccion\": \"Av. Juárez, Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 16, \"id_usuario\": 2, \"descripcion\": \"Hospedaje tradicional con fácil acceso a la plaza principal.\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27800000, \"ubicacion_lon\": -97.95550000, \"nombre_negocio\": \"Hotel Plaza San Carlos\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(9,1,'Panecitow','INSERT','hoteles',16,NULL,'{\"estrellas\": 4, \"id_negocio\": 16, \"hora_check_in\": \"15:00:00.000000\", \"hora_check_out\": \"13:00:00.000000\", \"abierto_24_horas\": 0, \"precio_por_noche\": 800.00}','2026-12-12 21:13:25'),(10,1,'Panecitow','INSERT','negocios',17,NULL,'{\"slug\": \"hotel-el-cafetalero\", \"estado\": \"aprobado\", \"direccion\": \"Carretera a Huauchinango, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 17, \"id_usuario\": 2, \"descripcion\": \"El sabor de la tradición: ambiente colonial y rústico único en la región.\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 20.28100000, \"ubicacion_lon\": -97.95200000, \"nombre_negocio\": \"Hotel El Cafetalero\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(11,1,'Panecitow','INSERT','hoteles',17,NULL,'{\"estrellas\": 3, \"id_negocio\": 17, \"hora_check_in\": \"14:00:00.000000\", \"hora_check_out\": \"12:00:00.000000\", \"abierto_24_horas\": 0, \"precio_por_noche\": 850.00}','2026-12-12 21:13:25'),(12,1,'Panecitow','INSERT','negocios',18,NULL,'{\"slug\": \"hotel-nazareth\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 18, \"id_usuario\": 2, \"descripcion\": \"Opción económica y tranquila para descansar después de recorrer la sierra.\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27500000, \"ubicacion_lon\": -97.95900000, \"nombre_negocio\": \"Hotel Nazareth\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(13,1,'Panecitow','INSERT','hoteles',18,NULL,'{\"estrellas\": 3, \"id_negocio\": 18, \"hora_check_in\": \"15:00:00.000000\", \"hora_check_out\": \"12:00:00.000000\", \"abierto_24_horas\": 0, \"precio_por_noche\": 700.00}','2026-12-12 21:13:25'),(14,1,'Panecitow','INSERT','negocios',19,NULL,'{\"slug\": \"hotel-mi-ranchito\", \"estado\": \"aprobado\", \"direccion\": \"Salida a Pantepec, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 19, \"id_usuario\": 2, \"descripcion\": \"Perfecto para estar en contacto con la naturaleza, rodeado de vegetación y aire de la sierra.\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 20.28400000, \"ubicacion_lon\": -97.94800000, \"nombre_negocio\": \"Hotel Mi Ranchito\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(15,1,'Panecitow','INSERT','hoteles',19,NULL,'{\"estrellas\": 5, \"id_negocio\": 19, \"hora_check_in\": \"15:00:00.000000\", \"hora_check_out\": \"12:00:00.000000\", \"abierto_24_horas\": 1, \"precio_por_noche\": 1500.00}','2026-12-12 21:13:25'),(16,1,'Panecitow','INSERT','negocios',20,NULL,'{\"slug\": \"restaurante-aranjuez\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 20, \"id_usuario\": 2, \"descripcion\": \"Desayunos, comidas y cenas con un toque gourmet y excelente servicio.\", \"aprobado_por\": 1, \"id_categoria\": 2, \"razon_rechazo\": null, \"ubicacion_lat\": 20.28050000, \"ubicacion_lon\": -97.95300000, \"nombre_negocio\": \"Restaurante Aranjuez\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(17,1,'Panecitow','INSERT','restaurantes',20,NULL,'{\"id_negocio\": 20, \"tipo_comida\": \"Fusión\", \"horario_cierre\": \"21:30:00.000000\", \"abierto_24_horas\": 0, \"horario_apertura\": \"07:30:00.000000\", \"servicio_domicilio\": 1}','2026-12-12 21:13:25'),(18,1,'Panecitow','INSERT','negocios',21,NULL,'{\"slug\": \"restaurante-colibri\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 21, \"id_usuario\": 2, \"descripcion\": \"Un ambiente acogedor con los mejores platillos de la región.\", \"aprobado_por\": 1, \"id_categoria\": 2, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27750000, \"ubicacion_lon\": -97.95600000, \"nombre_negocio\": \"Colibrí\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(19,1,'Panecitow','INSERT','restaurantes',21,NULL,'{\"id_negocio\": 21, \"tipo_comida\": \"Comida Mexicana\", \"horario_cierre\": \"20:00:00.000000\", \"abierto_24_horas\": 0, \"horario_apertura\": \"08:00:00.000000\", \"servicio_domicilio\": 1}','2026-12-12 21:13:25'),(20,1,'Panecitow','INSERT','negocios',22,NULL,'{\"slug\": \"restaurante-don-mundo\", \"estado\": \"aprobado\", \"direccion\": \"Av. Juárez, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 22, \"id_usuario\": 2, \"descripcion\": \"Las mejores parrilladas y carnes asadas para disfrutar con amigos y familia.\", \"aprobado_por\": 1, \"id_categoria\": 2, \"razon_rechazo\": null, \"ubicacion_lat\": 20.28200000, \"ubicacion_lon\": -97.95100000, \"nombre_negocio\": \"Don Mundo\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(21,1,'Panecitow','INSERT','restaurantes',22,NULL,'{\"id_negocio\": 22, \"tipo_comida\": \"Parrilladas\", \"horario_cierre\": \"22:00:00.000000\", \"abierto_24_horas\": 0, \"horario_apertura\": \"12:00:00.000000\", \"servicio_domicilio\": 1}','2026-12-12 21:13:25'),(22,1,'Panecitow','INSERT','negocios',23,NULL,'{\"slug\": \"restaurante-el-cuate\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 23, \"id_usuario\": 2, \"descripcion\": \"Antojitos, tacos y un excelente ambiente familiar a cualquier hora.\", \"aprobado_por\": 1, \"id_categoria\": 2, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27450000, \"ubicacion_lon\": -97.95850000, \"nombre_negocio\": \"El Cuate\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(23,1,'Panecitow','INSERT','restaurantes',23,NULL,'{\"id_negocio\": 23, \"tipo_comida\": \"Antojitos y Tacos\", \"horario_cierre\": \"23:30:00.000000\", \"abierto_24_horas\": 0, \"horario_apertura\": \"13:00:00.000000\", \"servicio_domicilio\": 1}','2026-12-12 21:13:25'),(24,1,'Panecitow','INSERT','negocios',24,NULL,'{\"slug\": \"restaurante-gran-tradicion\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 24, \"id_usuario\": 2, \"descripcion\": \"Comida típica poblana con recetas que pasan de generación en generación.\", \"aprobado_por\": 1, \"id_categoria\": 2, \"razon_rechazo\": null, \"ubicacion_lat\": 20.28150000, \"ubicacion_lon\": -97.95750000, \"nombre_negocio\": \"Gran Tradición\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(25,1,'Panecitow','INSERT','restaurantes',24,NULL,'{\"id_negocio\": 24, \"tipo_comida\": \"Tradicional Poblana\", \"horario_cierre\": \"22:00:00.000000\", \"abierto_24_horas\": 0, \"horario_apertura\": \"09:00:00.000000\", \"servicio_domicilio\": 0}','2026-12-12 21:13:25'),(26,1,'Panecitow','INSERT','negocios',25,NULL,'{\"slug\": \"restaurante-la-terraza\", \"estado\": \"aprobado\", \"direccion\": \"Cerro del Peinado, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 25, \"id_usuario\": 2, \"descripcion\": \"Disfruta tu comida con una vista privilegiada del pueblo mágico.\", \"aprobado_por\": 1, \"id_categoria\": 2, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27950000, \"ubicacion_lon\": -97.94950000, \"nombre_negocio\": \"La Terraza\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(27,1,'Panecitow','INSERT','restaurantes',25,NULL,'{\"id_negocio\": 25, \"tipo_comida\": \"Internacional y Cafetería\", \"horario_cierre\": \"21:00:00.000000\", \"abierto_24_horas\": 0, \"horario_apertura\": \"08:00:00.000000\", \"servicio_domicilio\": 0}','2026-12-12 21:13:25'),(28,1,'Panecitow','INSERT','negocios',26,NULL,'{\"slug\": \"cruz-celestial-mirador\", \"estado\": \"aprobado\", \"direccion\": \"Cerro de la Cruz, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 26, \"id_usuario\": 2, \"descripcion\": \"Sube los cientos de escalones para llegar a esta cruz monumental con piso de cristal y una vista increíble.\", \"aprobado_por\": 1, \"id_categoria\": 3, \"razon_rechazo\": null, \"ubicacion_lat\": 20.29000000, \"ubicacion_lon\": -97.96000000, \"nombre_negocio\": \"Cruz Celestial (Mirador)\", \"fecha_aprobacion\": \"2026-12-12 15:13:25.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:25'),(29,1,'Panecitow','INSERT','sitios_turisticos',26,NULL,'{\"dificultad\": \"alta\", \"id_negocio\": 26, \"costo_acceso\": 0.00, \"recomendaciones\": \"Llevar agua, tenis muy cómodos y subir a tu propio ritmo.\", \"abierto_24_horas\": 0}','2026-12-12 21:13:25'),(30,1,'Panecitow','INSERT','negocios',27,NULL,'{\"slug\": \"maravillas-naturales\", \"estado\": \"aprobado\", \"direccion\": \"Sierra de Xicotepec, Puebla\", \"deleted_at\": null, \"id_negocio\": 27, \"id_usuario\": 2, \"descripcion\": \"Explora las cascadas, ríos y senderos que rodean la sierra mágica de Xicotepec.\", \"aprobado_por\": 1, \"id_categoria\": 3, \"razon_rechazo\": null, \"ubicacion_lat\": 20.30500000, \"ubicacion_lon\": -97.97500000, \"nombre_negocio\": \"Maravillas Naturales\", \"fecha_aprobacion\": \"2026-12-12 15:13:26.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:26'),(31,1,'Panecitow','INSERT','sitios_turisticos',27,NULL,'{\"dificultad\": \"media\", \"id_negocio\": 27, \"costo_acceso\": 0.00, \"recomendaciones\": \"Uso de repelente, bloqueador solar y ropa que se pueda mojar.\", \"abierto_24_horas\": 0}','2026-12-12 21:13:26'),(32,1,'Panecitow','INSERT','negocios',28,NULL,'{\"slug\": \"museo-carranza\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 28, \"id_usuario\": 2, \"descripcion\": \"Museo dedicado a Venustiano Carranza y a la historia de la región.\", \"aprobado_por\": 1, \"id_categoria\": 3, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27850000, \"ubicacion_lon\": -97.95500000, \"nombre_negocio\": \"Museo Carranza\", \"fecha_aprobacion\": \"2026-12-12 15:13:26.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:26'),(33,1,'Panecitow','INSERT','sitios_turisticos',28,NULL,'{\"dificultad\": \"baja\", \"id_negocio\": 28, \"costo_acceso\": 50.00, \"recomendaciones\": \"Llegar temprano para alcanzar los recorridos guiados.\", \"abierto_24_horas\": 0}','2026-12-12 21:13:26'),(34,1,'Panecitow','INSERT','negocios',29,NULL,'{\"slug\": \"parroquia-san-juan\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 29, \"id_usuario\": 2, \"descripcion\": \"Templo histórico en el centro de Xicotepec, joya arquitectónica del pueblo mágico.\", \"aprobado_por\": 1, \"id_categoria\": 3, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27900000, \"ubicacion_lon\": -97.95450000, \"nombre_negocio\": \"Parroquia de San Juan\", \"fecha_aprobacion\": \"2026-12-12 15:13:26.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:26'),(35,1,'Panecitow','INSERT','sitios_turisticos',29,NULL,'{\"dificultad\": \"baja\", \"id_negocio\": 29, \"costo_acceso\": 0.00, \"recomendaciones\": \"Abierto al público, ideal para la fotografía arquitectónica.\", \"abierto_24_horas\": 0}','2026-12-12 21:13:26'),(36,1,'Panecitow','INSERT','negocios',30,NULL,'{\"slug\": \"xochipila\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 30, \"id_usuario\": 2, \"descripcion\": \"Centro ceremonial con vestigios prehispánicos en el corazón del pueblo.\", \"aprobado_por\": 1, \"id_categoria\": 3, \"razon_rechazo\": null, \"ubicacion_lat\": 20.28000000, \"ubicacion_lon\": -97.95600000, \"nombre_negocio\": \"Xochipila\", \"fecha_aprobacion\": \"2026-12-12 15:13:26.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:26'),(37,1,'Panecitow','INSERT','sitios_turisticos',30,NULL,'{\"dificultad\": \"baja\", \"id_negocio\": 30, \"costo_acceso\": 0.00, \"recomendaciones\": \"Visitar durante las fiestas patronales para ver las danzas.\", \"abierto_24_horas\": 0}','2026-12-12 21:13:26'),(38,1,'Panecitow','INSERT','negocios',31,NULL,'{\"slug\": \"mirador-virgen-guadalupe\", \"estado\": \"aprobado\", \"direccion\": \"Cerro de la Virgen, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 31, \"id_usuario\": 2, \"descripcion\": \"Mirador con vista panorámica del valle de Xicotepec.\", \"aprobado_por\": 1, \"id_categoria\": 3, \"razon_rechazo\": null, \"ubicacion_lat\": 20.28800000, \"ubicacion_lon\": -97.95000000, \"nombre_negocio\": \"Mirador Virgen de Guadalupe\", \"fecha_aprobacion\": \"2026-12-12 15:13:26.000000\", \"otras_amenidades\": null}','2026-12-12 21:13:26'),(39,1,'Panecitow','INSERT','sitios_turisticos',31,NULL,'{\"dificultad\": \"baja\", \"id_negocio\": 31, \"costo_acceso\": 0.00, \"recomendaciones\": \"Llevar cámara y respetar el área sagrada.\", \"abierto_24_horas\": 0}','2026-12-12 21:13:26'),(40,1,'Panecitow','INSERT','galeria_negocio',10,NULL,'{\"id_foto\": 10, \"ruta_foto\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Vista%20de%20Xicotepec%20de%20Ju%C3%A1rez.jpg?width=1024\", \"es_portada\": 1, \"id_negocio\": 26}','2026-12-12 21:30:14'),(41,1,'Panecitow','INSERT','galeria_negocio',11,NULL,'{\"id_foto\": 11, \"ruta_foto\": \"https://lh3.googleusercontent.com/p/AF1QipNh-DMAVly4v87FEAiNqhVcLmnZv64uYuZI4dWQ=s680-w680-h510-rw\", \"es_portada\": 1, \"id_negocio\": 17}','2026-12-12 21:30:14'),(42,1,'Panecitow','INSERT','galeria_negocio',12,NULL,'{\"id_foto\": 12, \"ruta_foto\": \"https://fontana.puebla-todos-los-hoteles.com/data/Images/OriginalPhoto/5872/587234/587234217/image-xicotepec-de-juarez-hotel-fontana-2.JPEG\", \"es_portada\": 1, \"id_negocio\": 15}','2026-12-12 21:30:14'),(43,1,'Panecitow','INSERT','galeria_negocio',13,NULL,'{\"id_foto\": 13, \"ruta_foto\": \"https://mi-ranchito.puebla-todos-los-hoteles.com/data/Images/OriginalPhoto/4498/449831/449831700/image-xicotepec-de-juarez-hotel-mi-ranchito-2.JPEG\", \"es_portada\": 1, \"id_negocio\": 19}','2026-12-12 21:30:14'),(44,1,'Panecitow','INSERT','galeria_negocio',14,NULL,'{\"id_foto\": 14, \"ruta_foto\": \"https://lh3.googleusercontent.com/p/AF1QipOhWvwXW21A3vGgV5LNMjsiVuntIH76YxMF2qSR=s680-w680-h510-rw\", \"es_portada\": 1, \"id_negocio\": 18}','2026-12-12 21:30:14'),(45,1,'Panecitow','INSERT','galeria_negocio',15,NULL,'{\"id_foto\": 15, \"ruta_foto\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Xicotepec.jpg?width=1024\", \"es_portada\": 1, \"id_negocio\": 16}','2026-12-12 21:30:14'),(46,1,'Panecitow','INSERT','galeria_negocio',16,NULL,'{\"id_foto\": 16, \"ruta_foto\": \"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/6c/9a/3d/habitacion-con-una-cama.jpg?w=1200&h=-1&s=1\", \"es_portada\": 1, \"id_negocio\": 14}','2026-12-12 21:30:14'),(47,1,'Panecitow','INSERT','galeria_negocio',17,NULL,'{\"id_foto\": 17, \"ruta_foto\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Cascada%20en%20Tlaxcalantongo%20Puebla%20-%20panoramio.jpg?width=1024\", \"es_portada\": 1, \"id_negocio\": 27}','2026-12-12 21:30:14'),(48,1,'Panecitow','INSERT','galeria_negocio',18,NULL,'{\"id_foto\": 18, \"ruta_foto\": \"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/64/9c/6b/monumento-de-la-virgen.jpg?w=1200&h=-1&s=1\", \"es_portada\": 1, \"id_negocio\": 31}','2026-12-12 21:30:14'),(49,1,'Panecitow','INSERT','galeria_negocio',19,NULL,'{\"id_foto\": 19, \"ruta_foto\": \"https://escapadas.mexicodesconocido.com.mx/wp-content/uploads/2020/10/museo-casa-carranza_md_ok.jpg\", \"es_portada\": 1, \"id_negocio\": 28}','2026-12-12 21:30:14'),(50,1,'Panecitow','INSERT','galeria_negocio',20,NULL,'{\"id_foto\": 20, \"ruta_foto\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Cupula%20e%20Iglesia%20de%20San%20Juan%20Bautista%20-%20panoramio.jpg?width=1024\", \"es_portada\": 1, \"id_negocio\": 29}','2026-12-12 21:30:14'),(51,1,'Panecitow','INSERT','galeria_negocio',21,NULL,'{\"id_foto\": 21, \"ruta_foto\": \"https://commons.wikimedia.org/wiki/Special:FilePath/Xicotepec%20banner.jpg?width=1024\", \"es_portada\": 1, \"id_negocio\": 20}','2026-12-12 21:30:14'),(52,1,'Panecitow','INSERT','galeria_negocio',22,NULL,'{\"id_foto\": 22, \"ruta_foto\": \"https://img.restaurantguru.com/r630-Restaurante-Colibri-La-Casa-De-Piedra-interior.jpg\", \"es_portada\": 1, \"id_negocio\": 21}','2026-12-12 21:30:14'),(53,1,'Panecitow','INSERT','galeria_negocio',23,NULL,'{\"id_foto\": 23, \"ruta_foto\": \"https://img.restaurantguru.com/r01e-Parrilladas-Don-Mundo-interior-2022-10.jpg\", \"es_portada\": 1, \"id_negocio\": 22}','2026-12-12 21:30:14'),(54,1,'Panecitow','INSERT','galeria_negocio',24,NULL,'{\"id_foto\": 24, \"ruta_foto\": \"https://d2kihw5e8drjh5.cloudfront.net/eyJidWNrZXQiOiJ1dGEtaW1hZ2VzIiwia2V5IjoicGxhY2VfaW1nL196MkNLWE5nU2JHX3VIZ2FRZFBhVmciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjY0MCwiaGVpZ2h0Ijo2NDAsImZpdCI6Imluc2lkZSJ9LCJyb3RhdGUiOm51bGwsInRvRm9ybWF0IjogIndlYnAifX0=\", \"es_portada\": 1, \"id_negocio\": 23}','2026-12-12 21:30:14'),(55,1,'Panecitow','INSERT','galeria_negocio',25,NULL,'{\"id_foto\": 25, \"ruta_foto\": \"https://img.restaurantguru.com/re73-Restaurante-Gran-Tradicion-design.jpg\", \"es_portada\": 1, \"id_negocio\": 24}','2026-12-12 21:30:14'),(56,1,'Panecitow','INSERT','galeria_negocio',26,NULL,'{\"id_foto\": 26, \"ruta_foto\": \"https://d2kihw5e8drjh5.cloudfront.net/eyJidWNrZXQiOiJ1dGEtaW1hZ2VzIiwia2V5IjoicGxhY2VfaW1nL0U3SGtlODJGUk1PUGMxclBRQlJvdGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjY0MCwiaGVpZ2h0Ijo2NDAsImZpdCI6Imluc2lkZSJ9LCJyb3RhdGUiOm51bGwsInRvRm9ybWF0IjogIndlYnAifX0=\", \"es_portada\": 1, \"id_negocio\": 25}','2026-12-12 21:30:14'),(57,1,'Panecitow','INSERT','galeria_negocio',27,NULL,'{\"id_foto\": 27, \"ruta_foto\": \"https://commons.wikimedia.org/wiki/Special:FilePath/20260209%20161105%20Centro%20del%20pueblo%20m%C3%A1gico%20de%20Xicotepec%20de%20Ju%C3%A1rez.%20Puebla%20M%C3%A9xico.jpg?width=1024\", \"es_portada\": 1, \"id_negocio\": 30}','2026-12-12 21:30:14'),(58,1,'Panecitow','UPDATE','negocios',1,'{\"slug\": \"hotel-casa-blanca\", \"estado\": \"aprobado\", \"direccion\": \"Av. Costera 123\", \"deleted_at\": null, \"id_negocio\": 1, \"id_usuario\": 2, \"descripcion\": \"Hotel céntrico con vista al mar\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": null, \"ubicacion_lon\": null, \"nombre_negocio\": \"Hotel Casa Blanca\", \"fecha_aprobacion\": \"2026-11-26 17:47:21.000000\", \"otras_amenidades\": null}','{\"slug\": \"hotel-casa-blanca\", \"estado\": \"aprobado\", \"direccion\": \"Centro, Xicotepec de Juárez, Puebla\", \"deleted_at\": null, \"id_negocio\": 1, \"id_usuario\": 2, \"descripcion\": \"Hotel céntrico de Xicotepec con habitaciones cómodas y atención personalizada.\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27900000, \"ubicacion_lon\": -97.95500000, \"nombre_negocio\": \"Hotel Casa Blanca\", \"fecha_aprobacion\": \"2026-11-26 17:47:21.000000\", \"otras_amenidades\": null}','2026-12-13 00:16:37'),(59,1,'Panecitow','DELETE','negocios',3,'{\"slug\": \"hotel-prueba-api-85b40eff\", \"estado\": \"aprobado\", \"direccion\": null, \"deleted_at\": null, \"id_negocio\": 3, \"id_usuario\": 2, \"descripcion\": \"Negocio temporal creado para validar el esquema nuevo\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 0.00000000, \"ubicacion_lon\": 0.00000000, \"nombre_negocio\": \"Hotel Prueba API\", \"fecha_aprobacion\": \"2026-11-26 17:48:55.000000\", \"otras_amenidades\": null}',NULL,'2026-12-13 00:16:37'),(60,1,'Panecitow','DELETE','negocios',4,'{\"slug\": \"restaurante-miku-lito\", \"estado\": \"aprobado\", \"direccion\": \"Av. Vocaloid 16\", \"deleted_at\": null, \"id_negocio\": 4, \"id_usuario\": 2, \"descripcion\": \"El restaurante de la Miku BROOOOOOO.\", \"aprobado_por\": 1, \"id_categoria\": 2, \"razon_rechazo\": null, \"ubicacion_lat\": null, \"ubicacion_lon\": null, \"nombre_negocio\": \"Restaurante Miku-Lito\", \"fecha_aprobacion\": \"2026-11-26 18:46:41.000000\", \"otras_amenidades\": null}',NULL,'2026-12-13 00:16:37'),(61,1,'Panecitow','DELETE','negocios',5,'{\"slug\": \"mirador-drill-teto\", \"estado\": \"aprobado\", \"direccion\": \"Cerro del Peinado\", \"deleted_at\": null, \"id_negocio\": 5, \"id_usuario\": 2, \"descripcion\": \"Un mirador con aire de drill, vistas triples y cero compasión para las escaleras.\", \"aprobado_por\": 1, \"id_categoria\": 3, \"razon_rechazo\": null, \"ubicacion_lat\": null, \"ubicacion_lon\": null, \"nombre_negocio\": \"Mirador Kasane Teto\", \"fecha_aprobacion\": \"2026-11-26 17:55:20.000000\", \"otras_amenidades\": null}',NULL,'2026-12-13 00:16:37'),(62,1,'Panecitow','DELETE','negocios',7,'{\"slug\": \"hotel-de-las-horas-073c726e\", \"estado\": \"aprobado\", \"direccion\": null, \"deleted_at\": null, \"id_negocio\": 7, \"id_usuario\": 2, \"descripcion\": \"Prueba visual de amenidades y horarios\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 0.00000000, \"ubicacion_lon\": 0.00000000, \"nombre_negocio\": \"Hotel de las Horas\", \"fecha_aprobacion\": \"2026-11-26 18:46:42.000000\", \"otras_amenidades\": \"Terraza.\"}',NULL,'2026-12-13 00:16:37'),(63,1,'Panecitow','DELETE','negocios',8,'{\"slug\": \"teto-24-7-tacos-357b7501\", \"estado\": \"aprobado\", \"direccion\": null, \"deleted_at\": null, \"id_negocio\": 8, \"id_usuario\": 2, \"descripcion\": \"Tacos y drill a cualquier hora\", \"aprobado_por\": 1, \"id_categoria\": 2, \"razon_rechazo\": null, \"ubicacion_lat\": 0.00000000, \"ubicacion_lon\": 0.00000000, \"nombre_negocio\": \"Teto 24/7 Tacos\", \"fecha_aprobacion\": \"2026-11-26 18:46:43.000000\", \"otras_amenidades\": null}',NULL,'2026-12-13 00:16:37'),(64,1,'Panecitow','DELETE','negocios',9,'{\"slug\": \"miku-hotel-5b56d2c6\", \"estado\": \"aprobado\", \"direccion\": null, \"deleted_at\": null, \"id_negocio\": 9, \"id_usuario\": 2, \"descripcion\": \"Es el hotel oficial de la MIKUU\", \"aprobado_por\": 1, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 20.24313120, \"ubicacion_lon\": -97.94010920, \"nombre_negocio\": \"Miku hotel\", \"fecha_aprobacion\": \"2026-11-26 19:01:34.000000\", \"otras_amenidades\": \"Musica del Kendrick Lamar\"}',NULL,'2026-12-13 00:16:37'),(65,1,'Panecitow','DELETE','negocios',11,'{\"slug\": \"mirador-teto-24-7-3dffe6cc\", \"estado\": \"aprobado\", \"direccion\": null, \"deleted_at\": null, \"id_negocio\": 11, \"id_usuario\": 2, \"descripcion\": \"Acceso eterno al mirador\", \"aprobado_por\": 1, \"id_categoria\": 3, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27960000, \"ubicacion_lon\": -97.95480000, \"nombre_negocio\": \"Mirador Teto 24/7\", \"fecha_aprobacion\": \"2026-11-26 18:46:49.000000\", \"otras_amenidades\": null}',NULL,'2026-12-13 00:16:37'),(66,1,'Panecitow','DELETE','negocios',12,'{\"slug\": \"hotel-recepcion-24-7-f0a09bdd\", \"estado\": \"pendiente\", \"direccion\": null, \"deleted_at\": null, \"id_negocio\": 12, \"id_usuario\": 2, \"descripcion\": \"Recepci�n siempre despierta\", \"aprobado_por\": null, \"id_categoria\": 1, \"razon_rechazo\": null, \"ubicacion_lat\": 20.27960000, \"ubicacion_lon\": -97.95480000, \"nombre_negocio\": \"Hotel Recepcion 24/7\", \"fecha_aprobacion\": null, \"otras_amenidades\": null}',NULL,'2026-12-13 00:16:37');
/*!40000 ALTER TABLE `auditoria_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categorias`
--

DROP TABLE IF EXISTS `categorias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categorias` (
  `id_categoria` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `icono` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id_categoria`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categorias`
--

LOCK TABLES `categorias` WRITE;
/*!40000 ALTER TABLE `categorias` DISABLE KEYS */;
INSERT INTO `categorias` VALUES (1,'Hotel','bed'),(2,'Restaurante','utensils'),(3,'Sitio Turístico','mountain');
/*!40000 ALTER TABLE `categorias` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_categorias_after_insert` AFTER INSERT ON `categorias` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'categorias',
        NEW.id_categoria,
        NULL,
        JSON_OBJECT('id_categoria', NEW.id_categoria, 'nombre', NEW.nombre, 'icono', NEW.icono)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_categorias_after_update` AFTER UPDATE ON `categorias` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'categorias',
        NEW.id_categoria,
        JSON_OBJECT('id_categoria', OLD.id_categoria, 'nombre', OLD.nombre, 'icono', OLD.icono),
        JSON_OBJECT('id_categoria', NEW.id_categoria, 'nombre', NEW.nombre, 'icono', NEW.icono)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_categorias_after_delete` AFTER DELETE ON `categorias` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'categorias',
        OLD.id_categoria,
        JSON_OBJECT('id_categoria', OLD.id_categoria, 'nombre', OLD.nombre, 'icono', OLD.icono),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `favoritos`
--

DROP TABLE IF EXISTS `favoritos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `favoritos` (
  `id_usuario` int NOT NULL,
  `id_negocio` int NOT NULL,
  `fecha_agregado` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_usuario`,`id_negocio`),
  KEY `id_negocio` (`id_negocio`),
  CONSTRAINT `favoritos_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE,
  CONSTRAINT `favoritos_ibfk_2` FOREIGN KEY (`id_negocio`) REFERENCES `negocios` (`id_negocio`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `favoritos`
--

LOCK TABLES `favoritos` WRITE;
/*!40000 ALTER TABLE `favoritos` DISABLE KEYS */;
INSERT INTO `favoritos` VALUES (1,1,'2026-11-27 00:01:33');
/*!40000 ALTER TABLE `favoritos` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_favoritos_after_insert` AFTER INSERT ON `favoritos` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'favoritos',
        CONCAT(NEW.id_usuario, '-', NEW.id_negocio),
        NULL,
        JSON_OBJECT('id_usuario', NEW.id_usuario, 'id_negocio', NEW.id_negocio, 'fecha_agregado', NEW.fecha_agregado)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_favoritos_after_update` AFTER UPDATE ON `favoritos` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'favoritos',
        CONCAT(NEW.id_usuario, '-', NEW.id_negocio),
        JSON_OBJECT('id_usuario', OLD.id_usuario, 'id_negocio', OLD.id_negocio, 'fecha_agregado', OLD.fecha_agregado),
        JSON_OBJECT('id_usuario', NEW.id_usuario, 'id_negocio', NEW.id_negocio, 'fecha_agregado', NEW.fecha_agregado)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_favoritos_after_delete` AFTER DELETE ON `favoritos` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, OLD.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'favoritos',
        CONCAT(OLD.id_usuario, '-', OLD.id_negocio),
        JSON_OBJECT('id_usuario', OLD.id_usuario, 'id_negocio', OLD.id_negocio, 'fecha_agregado', OLD.fecha_agregado),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `galeria_negocio`
--

DROP TABLE IF EXISTS `galeria_negocio`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `galeria_negocio` (
  `id_foto` int NOT NULL AUTO_INCREMENT,
  `id_negocio` int NOT NULL,
  `ruta_foto` varchar(255) NOT NULL,
  `es_portada` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id_foto`),
  KEY `id_negocio` (`id_negocio`),
  CONSTRAINT `galeria_negocio_ibfk_1` FOREIGN KEY (`id_negocio`) REFERENCES `negocios` (`id_negocio`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=41 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `galeria_negocio`
--

LOCK TABLES `galeria_negocio` WRITE;
/*!40000 ALTER TABLE `galeria_negocio` DISABLE KEYS */;
INSERT INTO `galeria_negocio` VALUES (1,1,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRI14rgb8VX55Cd981E5UHHJfJVa4JrFTgqjkvGmM9XPMqzq87XUSn7AY&s=10',1),(10,26,'https://commons.wikimedia.org/wiki/Special:FilePath/Vista%20de%20Xicotepec%20de%20Ju%C3%A1rez.jpg?width=1024',1),(11,17,'https://lh3.googleusercontent.com/p/AF1QipNh-DMAVly4v87FEAiNqhVcLmnZv64uYuZI4dWQ=s680-w680-h510-rw',1),(12,15,'https://fontana.puebla-todos-los-hoteles.com/data/Images/OriginalPhoto/5872/587234/587234217/image-xicotepec-de-juarez-hotel-fontana-2.JPEG',1),(13,19,'https://mi-ranchito.puebla-todos-los-hoteles.com/data/Images/OriginalPhoto/4498/449831/449831700/image-xicotepec-de-juarez-hotel-mi-ranchito-2.JPEG',1),(14,18,'https://lh3.googleusercontent.com/p/AF1QipOhWvwXW21A3vGgV5LNMjsiVuntIH76YxMF2qSR=s680-w680-h510-rw',1),(15,16,'https://commons.wikimedia.org/wiki/Special:FilePath/Xicotepec.jpg?width=1024',1),(16,14,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/6c/9a/3d/habitacion-con-una-cama.jpg?w=1200&h=-1&s=1',1),(17,27,'https://commons.wikimedia.org/wiki/Special:FilePath/Cascada%20en%20Tlaxcalantongo%20Puebla%20-%20panoramio.jpg?width=1024',1),(18,31,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/64/9c/6b/monumento-de-la-virgen.jpg?w=1200&h=-1&s=1',1),(19,28,'https://escapadas.mexicodesconocido.com.mx/wp-content/uploads/2020/10/museo-casa-carranza_md_ok.jpg',1),(20,29,'https://commons.wikimedia.org/wiki/Special:FilePath/Cupula%20e%20Iglesia%20de%20San%20Juan%20Bautista%20-%20panoramio.jpg?width=1024',1),(21,20,'https://commons.wikimedia.org/wiki/Special:FilePath/Xicotepec%20banner.jpg?width=1024',1),(22,21,'https://img.restaurantguru.com/r630-Restaurante-Colibri-La-Casa-De-Piedra-interior.jpg',1),(23,22,'https://img.restaurantguru.com/r01e-Parrilladas-Don-Mundo-interior-2022-10.jpg',1),(24,23,'https://d2kihw5e8drjh5.cloudfront.net/eyJidWNrZXQiOiJ1dGEtaW1hZ2VzIiwia2V5IjoicGxhY2VfaW1nL196MkNLWE5nU2JHX3VIZ2FRZFBhVmciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjY0MCwiaGVpZ2h0Ijo2NDAsImZpdCI6Imluc2lkZSJ9LCJyb3RhdGUiOm51bGwsInRvRm9ybWF0IjogIndlYnAifX0=',1),(25,24,'https://img.restaurantguru.com/re73-Restaurante-Gran-Tradicion-design.jpg',1),(26,25,'https://d2kihw5e8drjh5.cloudfront.net/eyJidWNrZXQiOiJ1dGEtaW1hZ2VzIiwia2V5IjoicGxhY2VfaW1nL0U3SGtlODJGUk1PUGMxclBRQlJvdGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjY0MCwiaGVpZ2h0Ijo2NDAsImZpdCI6Imluc2lkZSJ9LCJyb3RhdGUiOm51bGwsInRvRm9ybWF0IjogIndlYnAifX0=',1),(27,30,'https://commons.wikimedia.org/wiki/Special:FilePath/20260209%20161105%20Centro%20del%20pueblo%20m%C3%A1gico%20de%20Xicotepec%20de%20Ju%C3%A1rez.%20Puebla%20M%C3%A9xico.jpg?width=1024',1);
/*!40000 ALTER TABLE `galeria_negocio` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_galeria_negocio_after_insert` AFTER INSERT ON `galeria_negocio` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'galeria_negocio',
        NEW.id_foto,
        NULL,
        JSON_OBJECT(
            'id_foto', NEW.id_foto, 
            'id_negocio', NEW.id_negocio, 
            'ruta_foto', NEW.ruta_foto, 
            'es_portada', NEW.es_portada
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_galeria_negocio_after_update` AFTER UPDATE ON `galeria_negocio` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'galeria_negocio',
        NEW.id_foto,
        JSON_OBJECT(
            'id_foto', OLD.id_foto, 
            'id_negocio', OLD.id_negocio, 
            'ruta_foto', OLD.ruta_foto, 
            'es_portada', OLD.es_portada
        ),
        JSON_OBJECT(
            'id_foto', NEW.id_foto, 
            'id_negocio', NEW.id_negocio, 
            'ruta_foto', NEW.ruta_foto, 
            'es_portada', NEW.es_portada
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_galeria_negocio_after_delete` AFTER DELETE ON `galeria_negocio` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'galeria_negocio',
        OLD.id_foto,
        JSON_OBJECT(
            'id_foto', OLD.id_foto, 
            'id_negocio', OLD.id_negocio, 
            'ruta_foto', OLD.ruta_foto, 
            'es_portada', OLD.es_portada
        ),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `hoteles`
--

DROP TABLE IF EXISTS `hoteles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hoteles` (
  `id_negocio` int NOT NULL,
  `precio_por_noche` decimal(10,2) DEFAULT NULL,
  `hora_check_in` time DEFAULT NULL,
  `hora_check_out` time DEFAULT NULL,
  `estrellas` tinyint(1) DEFAULT NULL,
  `abierto_24_horas` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id_negocio`),
  CONSTRAINT `hoteles_ibfk_1` FOREIGN KEY (`id_negocio`) REFERENCES `negocios` (`id_negocio`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hoteles`
--

LOCK TABLES `hoteles` WRITE;
/*!40000 ALTER TABLE `hoteles` DISABLE KEYS */;
INSERT INTO `hoteles` VALUES (1,1450.00,'15:00:00','12:00:00',4,0),(14,1200.00,'15:00:00','12:00:00',5,0),(15,900.00,'15:00:00','12:00:00',4,0),(16,800.00,'15:00:00','13:00:00',4,0),(17,850.00,'14:00:00','12:00:00',3,0),(18,700.00,'15:00:00','12:00:00',3,0),(19,1500.00,'15:00:00','12:00:00',5,1);
/*!40000 ALTER TABLE `hoteles` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_hoteles_after_insert` AFTER INSERT ON `hoteles` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'hoteles',
        NEW.id_negocio,
        NULL,
        JSON_OBJECT(
            'id_negocio', NEW.id_negocio,
            'precio_por_noche', NEW.precio_por_noche,
            'hora_check_in', NEW.hora_check_in,
            'hora_check_out', NEW.hora_check_out,
            'estrellas', NEW.estrellas,
            'abierto_24_horas', NEW.abierto_24_horas
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_hoteles_after_update` AFTER UPDATE ON `hoteles` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'hoteles',
        NEW.id_negocio,
        JSON_OBJECT(
            'id_negocio', OLD.id_negocio,
            'precio_por_noche', OLD.precio_por_noche,
            'hora_check_in', OLD.hora_check_in,
            'hora_check_out', OLD.hora_check_out,
            'estrellas', OLD.estrellas,
            'abierto_24_horas', OLD.abierto_24_horas
        ),
        JSON_OBJECT(
            'id_negocio', NEW.id_negocio,
            'precio_por_noche', NEW.precio_por_noche,
            'hora_check_in', NEW.hora_check_in,
            'hora_check_out', NEW.hora_check_out,
            'estrellas', NEW.estrellas,
            'abierto_24_horas', NEW.abierto_24_horas
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_hoteles_after_delete` AFTER DELETE ON `hoteles` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'hoteles',
        OLD.id_negocio,
        JSON_OBJECT(
            'id_negocio', OLD.id_negocio,
            'precio_por_noche', OLD.precio_por_noche,
            'hora_check_in', OLD.hora_check_in,
            'hora_check_out', OLD.hora_check_out,
            'estrellas', OLD.estrellas,
            'abierto_24_horas', OLD.abierto_24_horas
        ),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `negocio_amenidades`
--

DROP TABLE IF EXISTS `negocio_amenidades`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `negocio_amenidades` (
  `id_negocio` int NOT NULL,
  `id_amenidad` int NOT NULL,
  PRIMARY KEY (`id_negocio`,`id_amenidad`),
  KEY `id_amenidad` (`id_amenidad`),
  CONSTRAINT `negocio_amenidades_ibfk_1` FOREIGN KEY (`id_negocio`) REFERENCES `negocios` (`id_negocio`) ON DELETE CASCADE,
  CONSTRAINT `negocio_amenidades_ibfk_2` FOREIGN KEY (`id_amenidad`) REFERENCES `amenidades` (`id_amenidad`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `negocio_amenidades`
--

LOCK TABLES `negocio_amenidades` WRITE;
/*!40000 ALTER TABLE `negocio_amenidades` DISABLE KEYS */;
INSERT INTO `negocio_amenidades` VALUES (1,1),(1,2);
/*!40000 ALTER TABLE `negocio_amenidades` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_negocio_amenidades_after_insert` AFTER INSERT ON `negocio_amenidades` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'negocio_amenidades',
        CONCAT(NEW.id_negocio, '-', NEW.id_amenidad),
        NULL,
        JSON_OBJECT('id_negocio', NEW.id_negocio, 'id_amenidad', NEW.id_amenidad)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_negocio_amenidades_after_update` AFTER UPDATE ON `negocio_amenidades` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'negocio_amenidades',
        CONCAT(NEW.id_negocio, '-', NEW.id_amenidad),
        JSON_OBJECT('id_negocio', OLD.id_negocio, 'id_amenidad', OLD.id_amenidad),
        JSON_OBJECT('id_negocio', NEW.id_negocio, 'id_amenidad', NEW.id_amenidad)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_negocio_amenidades_after_delete` AFTER DELETE ON `negocio_amenidades` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'negocio_amenidades',
        CONCAT(OLD.id_negocio, '-', OLD.id_amenidad),
        JSON_OBJECT('id_negocio', OLD.id_negocio, 'id_amenidad', OLD.id_amenidad),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `negocios`
--

DROP TABLE IF EXISTS `negocios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `negocios` (
  `id_negocio` int NOT NULL AUTO_INCREMENT,
  `slug` varchar(100) NOT NULL,
  `id_usuario` int NOT NULL,
  `id_categoria` int NOT NULL,
  `nombre_negocio` varchar(100) NOT NULL,
  `descripcion` text,
  `direccion` varchar(255) DEFAULT NULL,
  `ubicacion_lat` decimal(10,8) DEFAULT NULL,
  `ubicacion_lon` decimal(11,8) DEFAULT NULL,
  `estado` enum('pendiente','aprobado','rechazado') DEFAULT 'pendiente',
  `razon_rechazo` text,
  `aprobado_por` int DEFAULT NULL,
  `fecha_aprobacion` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL DEFAULT NULL,
  `otras_amenidades` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`id_negocio`),
  UNIQUE KEY `slug` (`slug`),
  KEY `id_usuario` (`id_usuario`),
  KEY `id_categoria` (`id_categoria`),
  KEY `aprobado_por` (`aprobado_por`),
  CONSTRAINT `negocios_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`),
  CONSTRAINT `negocios_ibfk_2` FOREIGN KEY (`id_categoria`) REFERENCES `categorias` (`id_categoria`),
  CONSTRAINT `negocios_ibfk_3` FOREIGN KEY (`aprobado_por`) REFERENCES `usuarios` (`id_usuario`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `negocios`
--

LOCK TABLES `negocios` WRITE;
/*!40000 ALTER TABLE `negocios` DISABLE KEYS */;
INSERT INTO `negocios` VALUES (1,'hotel-casa-blanca',2,1,'Hotel Casa Blanca','Hotel céntrico de Xicotepec con habitaciones cómodas y atención personalizada.','Centro, Xicotepec de Juárez, Puebla',20.27900000,-97.95500000,'aprobado',NULL,1,'2026-11-26 23:47:21','2026-11-26 23:23:18','2026-12-13 00:16:37',NULL,NULL),(14,'hotel-villa-de-cortes',2,1,'Hotel Villa de Cortés','Hotel cómodo y céntrico, a unos pasos del zócalo de Xicotepec.','Centro, Xicotepec de Juárez, Puebla',20.27650000,-97.95700000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(15,'hotel-fontana',2,1,'Hotel Fontana','Ubicado en el corazón del pueblo, ideal para salir a caminar y disfrutar del café local.','Centro, Xicotepec de Juárez, Puebla',20.27900000,-97.95400000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(16,'hotel-plaza-san-carlos',2,1,'Hotel Plaza San Carlos','Hospedaje tradicional con fácil acceso a la plaza principal.','Av. Juárez, Centro, Xicotepec de Juárez, Puebla',20.27800000,-97.95550000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(17,'hotel-el-cafetalero',2,1,'Hotel El Cafetalero','El sabor de la tradición: ambiente colonial y rústico único en la región.','Carretera a Huauchinango, Xicotepec de Juárez, Puebla',20.28100000,-97.95200000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(18,'hotel-nazareth',2,1,'Hotel Nazareth','Opción económica y tranquila para descansar después de recorrer la sierra.','Centro, Xicotepec de Juárez, Puebla',20.27500000,-97.95900000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(19,'hotel-mi-ranchito',2,1,'Hotel Mi Ranchito','Perfecto para estar en contacto con la naturaleza, rodeado de vegetación y aire de la sierra.','Salida a Pantepec, Xicotepec de Juárez, Puebla',20.28400000,-97.94800000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(20,'restaurante-aranjuez',2,2,'Restaurante Aranjuez','Desayunos, comidas y cenas con un toque gourmet y excelente servicio.','Centro, Xicotepec de Juárez, Puebla',20.28050000,-97.95300000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(21,'restaurante-colibri',2,2,'Colibrí','Un ambiente acogedor con los mejores platillos de la región.','Centro, Xicotepec de Juárez, Puebla',20.27750000,-97.95600000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(22,'restaurante-don-mundo',2,2,'Don Mundo','Las mejores parrilladas y carnes asadas para disfrutar con amigos y familia.','Av. Juárez, Xicotepec de Juárez, Puebla',20.28200000,-97.95100000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(23,'restaurante-el-cuate',2,2,'El Cuate','Antojitos, tacos y un excelente ambiente familiar a cualquier hora.','Centro, Xicotepec de Juárez, Puebla',20.27450000,-97.95850000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(24,'restaurante-gran-tradicion',2,2,'Gran Tradición','Comida típica poblana con recetas que pasan de generación en generación.','Centro, Xicotepec de Juárez, Puebla',20.28150000,-97.95750000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(25,'restaurante-la-terraza',2,2,'La Terraza','Disfruta tu comida con una vista privilegiada del pueblo mágico.','Cerro del Peinado, Xicotepec de Juárez, Puebla',20.27950000,-97.94950000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(26,'cruz-celestial-mirador',2,3,'Cruz Celestial (Mirador)','Sube los cientos de escalones para llegar a esta cruz monumental con piso de cristal y una vista increíble.','Cerro de la Cruz, Xicotepec de Juárez, Puebla',20.29000000,-97.96000000,'aprobado',NULL,1,'2026-12-12 21:13:25','2026-12-12 21:13:25','2026-12-12 21:13:25',NULL,NULL),(27,'maravillas-naturales',2,3,'Maravillas Naturales','Explora las cascadas, ríos y senderos que rodean la sierra mágica de Xicotepec.','Sierra de Xicotepec, Puebla',20.30500000,-97.97500000,'aprobado',NULL,1,'2026-12-12 21:13:26','2026-12-12 21:13:26','2026-12-12 21:13:26',NULL,NULL),(28,'museo-carranza',2,3,'Museo Carranza','Museo dedicado a Venustiano Carranza y a la historia de la región.','Centro, Xicotepec de Juárez, Puebla',20.27850000,-97.95500000,'aprobado',NULL,1,'2026-12-12 21:13:26','2026-12-12 21:13:26','2026-12-12 21:13:26',NULL,NULL),(29,'parroquia-san-juan',2,3,'Parroquia de San Juan','Templo histórico en el centro de Xicotepec, joya arquitectónica del pueblo mágico.','Centro, Xicotepec de Juárez, Puebla',20.27900000,-97.95450000,'aprobado',NULL,1,'2026-12-12 21:13:26','2026-12-12 21:13:26','2026-12-12 21:13:26',NULL,NULL),(30,'xochipila',2,3,'Xochipila','Centro ceremonial con vestigios prehispánicos en el corazón del pueblo.','Centro, Xicotepec de Juárez, Puebla',20.28000000,-97.95600000,'aprobado',NULL,1,'2026-12-12 21:13:26','2026-12-12 21:13:26','2026-12-12 21:13:26',NULL,NULL),(31,'mirador-virgen-guadalupe',2,3,'Mirador Virgen de Guadalupe','Mirador con vista panorámica del valle de Xicotepec.','Cerro de la Virgen, Xicotepec de Juárez, Puebla',20.28800000,-97.95000000,'aprobado',NULL,1,'2026-12-12 21:13:26','2026-12-12 21:13:26','2026-12-12 21:13:26',NULL,NULL);
/*!40000 ALTER TABLE `negocios` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_negocios_after_insert` AFTER INSERT ON `negocios` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'negocios',
        NEW.id_negocio,
        NULL,
        JSON_OBJECT(
            'id_negocio', NEW.id_negocio,
            'slug', NEW.slug,
            'id_usuario', NEW.id_usuario,
            'id_categoria', NEW.id_categoria,
            'nombre_negocio', NEW.nombre_negocio,
            'descripcion', NEW.descripcion,
            'direccion', NEW.direccion,
            'ubicacion_lat', NEW.ubicacion_lat,
            'ubicacion_lon', NEW.ubicacion_lon,
            'estado', NEW.estado,
            'razon_rechazo', NEW.razon_rechazo,
            'aprobado_por', NEW.aprobado_por,
            'fecha_aprobacion', NEW.fecha_aprobacion,
            'deleted_at', NEW.deleted_at,
            'otras_amenidades', NEW.otras_amenidades
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_negocios_after_update` AFTER UPDATE ON `negocios` FOR EACH ROW BEGIN
    DECLARE v_accion VARCHAR(20);
    
    IF OLD.deleted_at IS NULL AND NEW.deleted_at IS NOT NULL THEN
        SET v_accion = 'SOFT_DELETE';
    ELSEIF OLD.deleted_at IS NOT NULL AND NEW.deleted_at IS NULL THEN
        SET v_accion = 'RESTORE';
    ELSE
        SET v_accion = 'UPDATE';
    END IF;

    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.aprobado_por, NEW.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        v_accion,
        'negocios',
        NEW.id_negocio,
        JSON_OBJECT(
            'id_negocio', OLD.id_negocio,
            'slug', OLD.slug,
            'id_usuario', OLD.id_usuario,
            'id_categoria', OLD.id_categoria,
            'nombre_negocio', OLD.nombre_negocio,
            'descripcion', OLD.descripcion,
            'direccion', OLD.direccion,
            'ubicacion_lat', OLD.ubicacion_lat,
            'ubicacion_lon', OLD.ubicacion_lon,
            'estado', OLD.estado,
            'razon_rechazo', OLD.razon_rechazo,
            'aprobado_por', OLD.aprobado_por,
            'fecha_aprobacion', OLD.fecha_aprobacion,
            'deleted_at', OLD.deleted_at,
            'otras_amenidades', OLD.otras_amenidades
        ),
        JSON_OBJECT(
            'id_negocio', NEW.id_negocio,
            'slug', NEW.slug,
            'id_usuario', NEW.id_usuario,
            'id_categoria', NEW.id_categoria,
            'nombre_negocio', NEW.nombre_negocio,
            'descripcion', NEW.descripcion,
            'direccion', NEW.direccion,
            'ubicacion_lat', NEW.ubicacion_lat,
            'ubicacion_lon', NEW.ubicacion_lon,
            'estado', NEW.estado,
            'razon_rechazo', NEW.razon_rechazo,
            'aprobado_por', NEW.aprobado_por,
            'fecha_aprobacion', NEW.fecha_aprobacion,
            'deleted_at', NEW.deleted_at,
            'otras_amenidades', NEW.otras_amenidades
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_negocios_after_delete` AFTER DELETE ON `negocios` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, OLD.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'negocios',
        OLD.id_negocio,
        JSON_OBJECT(
            'id_negocio', OLD.id_negocio,
            'slug', OLD.slug,
            'id_usuario', OLD.id_usuario,
            'id_categoria', OLD.id_categoria,
            'nombre_negocio', OLD.nombre_negocio,
            'descripcion', OLD.descripcion,
            'direccion', OLD.direccion,
            'ubicacion_lat', OLD.ubicacion_lat,
            'ubicacion_lon', OLD.ubicacion_lon,
            'estado', OLD.estado,
            'razon_rechazo', OLD.razon_rechazo,
            'aprobado_por', OLD.aprobado_por,
            'fecha_aprobacion', OLD.fecha_aprobacion,
            'deleted_at', OLD.deleted_at,
            'otras_amenidades', OLD.otras_amenidades
        ),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `resenas`
--

DROP TABLE IF EXISTS `resenas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resenas` (
  `id_resena` int NOT NULL AUTO_INCREMENT,
  `id_negocio` int NOT NULL,
  `id_usuario` int NOT NULL,
  `calificacion` tinyint(1) DEFAULT NULL,
  `comentario` text,
  `status` enum('activo','inactivo') NOT NULL DEFAULT 'activo',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id_resena`),
  KEY `id_negocio` (`id_negocio`),
  KEY `id_usuario` (`id_usuario`),
  CONSTRAINT `resenas_ibfk_1` FOREIGN KEY (`id_negocio`) REFERENCES `negocios` (`id_negocio`) ON DELETE CASCADE,
  CONSTRAINT `resenas_ibfk_2` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE,
  CONSTRAINT `resenas_chk_1` CHECK ((`calificacion` between 1 and 5))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resenas`
--

LOCK TABLES `resenas` WRITE;
/*!40000 ALTER TABLE `resenas` DISABLE KEYS */;
/*!40000 ALTER TABLE `resenas` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_resenas_after_insert` AFTER INSERT ON `resenas` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'resenas',
        NEW.id_resena,
        NULL,
        JSON_OBJECT(
            'id_resena', NEW.id_resena,
            'id_negocio', NEW.id_negocio,
            'id_usuario', NEW.id_usuario,
            'calificacion', NEW.calificacion,
            'comentario', NEW.comentario,
            'status', NEW.status,
            'deleted_at', NEW.deleted_at
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_resenas_after_update` AFTER UPDATE ON `resenas` FOR EACH ROW BEGIN
    DECLARE v_accion VARCHAR(20);
    
    IF (OLD.deleted_at IS NULL AND NEW.deleted_at IS NOT NULL) OR (OLD.status = 'activo' AND NEW.status = 'inactivo') THEN
        SET v_accion = 'SOFT_DELETE';
    ELSEIF (OLD.deleted_at IS NOT NULL AND NEW.deleted_at IS NULL) OR (OLD.status = 'inactivo' AND NEW.status = 'activo') THEN
        SET v_accion = 'RESTORE';
    ELSE
        SET v_accion = 'UPDATE';
    END IF;

    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        v_accion,
        'resenas',
        NEW.id_resena,
        JSON_OBJECT(
            'id_resena', OLD.id_resena,
            'id_negocio', OLD.id_negocio,
            'id_usuario', OLD.id_usuario,
            'calificacion', OLD.calificacion,
            'comentario', OLD.comentario,
            'status', OLD.status,
            'deleted_at', OLD.deleted_at
        ),
        JSON_OBJECT(
            'id_resena', NEW.id_resena,
            'id_negocio', NEW.id_negocio,
            'id_usuario', NEW.id_usuario,
            'calificacion', NEW.calificacion,
            'comentario', NEW.comentario,
            'status', NEW.status,
            'deleted_at', NEW.deleted_at
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_resenas_after_delete` AFTER DELETE ON `resenas` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, OLD.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'resenas',
        OLD.id_resena,
        JSON_OBJECT(
            'id_resena', OLD.id_resena,
            'id_negocio', OLD.id_negocio,
            'id_usuario', OLD.id_usuario,
            'calificacion', OLD.calificacion,
            'comentario', OLD.comentario,
            'status', OLD.status,
            'deleted_at', OLD.deleted_at
        ),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `restaurantes`
--

DROP TABLE IF EXISTS `restaurantes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `restaurantes` (
  `id_negocio` int NOT NULL,
  `tipo_comida` varchar(100) DEFAULT NULL,
  `horario_apertura` time DEFAULT NULL,
  `horario_cierre` time DEFAULT NULL,
  `servicio_domicilio` tinyint(1) DEFAULT '0',
  `abierto_24_horas` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id_negocio`),
  CONSTRAINT `restaurantes_ibfk_1` FOREIGN KEY (`id_negocio`) REFERENCES `negocios` (`id_negocio`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `restaurantes`
--

LOCK TABLES `restaurantes` WRITE;
/*!40000 ALTER TABLE `restaurantes` DISABLE KEYS */;
INSERT INTO `restaurantes` VALUES (20,'Fusión','07:30:00','21:30:00',1,0),(21,'Comida Mexicana','08:00:00','20:00:00',1,0),(22,'Parrilladas','12:00:00','22:00:00',1,0),(23,'Antojitos y Tacos','13:00:00','23:30:00',1,0),(24,'Tradicional Poblana','09:00:00','22:00:00',0,0),(25,'Internacional y Cafetería','08:00:00','21:00:00',0,0);
/*!40000 ALTER TABLE `restaurantes` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_restaurantes_after_insert` AFTER INSERT ON `restaurantes` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'restaurantes',
        NEW.id_negocio,
        NULL,
        JSON_OBJECT(
            'id_negocio', NEW.id_negocio,
            'tipo_comida', NEW.tipo_comida,
            'horario_apertura', NEW.horario_apertura,
            'horario_cierre', NEW.horario_cierre,
            'servicio_domicilio', NEW.servicio_domicilio,
            'abierto_24_horas', NEW.abierto_24_horas
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_restaurantes_after_update` AFTER UPDATE ON `restaurantes` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'restaurantes',
        NEW.id_negocio,
        JSON_OBJECT(
            'id_negocio', OLD.id_negocio,
            'tipo_comida', OLD.tipo_comida,
            'horario_apertura', OLD.horario_apertura,
            'horario_cierre', OLD.horario_cierre,
            'servicio_domicilio', OLD.servicio_domicilio,
            'abierto_24_horas', OLD.abierto_24_horas
        ),
        JSON_OBJECT(
            'id_negocio', NEW.id_negocio,
            'tipo_comida', NEW.tipo_comida,
            'horario_apertura', NEW.horario_apertura,
            'horario_cierre', NEW.horario_cierre,
            'servicio_domicilio', NEW.servicio_domicilio,
            'abierto_24_horas', NEW.abierto_24_horas
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_restaurantes_after_delete` AFTER DELETE ON `restaurantes` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'restaurantes',
        OLD.id_negocio,
        JSON_OBJECT(
            'id_negocio', OLD.id_negocio,
            'tipo_comida', OLD.tipo_comida,
            'horario_apertura', OLD.horario_apertura,
            'horario_cierre', OLD.horario_cierre,
            'servicio_domicilio', OLD.servicio_domicilio,
            'abierto_24_horas', OLD.abierto_24_horas
        ),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id_rol` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `descripcion` text,
  PRIMARY KEY (`id_rol`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'admin','Administrador de la app.'),(2,'turista','Perfil de turista (rol por defecto al crear la cuenta).'),(3,'proveedor','Peril autorizado para subir negocios.');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_roles_after_insert` AFTER INSERT ON `roles` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'roles',
        NEW.id_rol,
        NULL,
        JSON_OBJECT(
            'id_rol', NEW.id_rol,
            'nombre', NEW.nombre,
            'descripcion', NEW.descripcion
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_roles_after_update` AFTER UPDATE ON `roles` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'roles',
        NEW.id_rol,
        JSON_OBJECT(
            'id_rol', OLD.id_rol,
            'nombre', OLD.nombre,
            'descripcion', OLD.descripcion
        ),
        JSON_OBJECT(
            'id_rol', NEW.id_rol,
            'nombre', NEW.nombre,
            'descripcion', NEW.descripcion
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_roles_after_delete` AFTER DELETE ON `roles` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'roles',
        OLD.id_rol,
        JSON_OBJECT(
            'id_rol', OLD.id_rol,
            'nombre', OLD.nombre,
            'descripcion', OLD.descripcion
        ),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `sitios_turisticos`
--

DROP TABLE IF EXISTS `sitios_turisticos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sitios_turisticos` (
  `id_negocio` int NOT NULL,
  `costo_acceso` decimal(10,2) DEFAULT NULL,
  `dificultad` enum('baja','media','alta') DEFAULT NULL,
  `recomendaciones` text,
  `abierto_24_horas` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id_negocio`),
  CONSTRAINT `sitios_turisticos_ibfk_1` FOREIGN KEY (`id_negocio`) REFERENCES `negocios` (`id_negocio`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sitios_turisticos`
--

LOCK TABLES `sitios_turisticos` WRITE;
/*!40000 ALTER TABLE `sitios_turisticos` DISABLE KEYS */;
INSERT INTO `sitios_turisticos` VALUES (26,0.00,'alta','Llevar agua, tenis muy cómodos y subir a tu propio ritmo.',0),(27,0.00,'media','Uso de repelente, bloqueador solar y ropa que se pueda mojar.',0),(28,50.00,'baja','Llegar temprano para alcanzar los recorridos guiados.',0),(29,0.00,'baja','Abierto al público, ideal para la fotografía arquitectónica.',0),(30,0.00,'baja','Visitar durante las fiestas patronales para ver las danzas.',0),(31,0.00,'baja','Llevar cámara y respetar el área sagrada.',0);
/*!40000 ALTER TABLE `sitios_turisticos` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_sitios_turisticos_after_insert` AFTER INSERT ON `sitios_turisticos` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'sitios_turisticos',
        NEW.id_negocio,
        NULL,
        JSON_OBJECT(
            'id_negocio', NEW.id_negocio,
            'costo_acceso', NEW.costo_acceso,
            'dificultad', NEW.dificultad,
            'recomendaciones', NEW.recomendaciones,
            'abierto_24_horas', NEW.abierto_24_horas
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_sitios_turisticos_after_update` AFTER UPDATE ON `sitios_turisticos` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'sitios_turisticos',
        NEW.id_negocio,
        JSON_OBJECT(
            'id_negocio', OLD.id_negocio,
            'costo_acceso', OLD.costo_acceso,
            'dificultad', OLD.dificultad,
            'recomendaciones', OLD.recomendaciones,
            'abierto_24_horas', OLD.abierto_24_horas
        ),
        JSON_OBJECT(
            'id_negocio', NEW.id_negocio,
            'costo_acceso', NEW.costo_acceso,
            'dificultad', NEW.dificultad,
            'recomendaciones', NEW.recomendaciones,
            'abierto_24_horas', NEW.abierto_24_horas
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_sitios_turisticos_after_delete` AFTER DELETE ON `sitios_turisticos` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        @usuario_id,
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'sitios_turisticos',
        OLD.id_negocio,
        JSON_OBJECT(
            'id_negocio', OLD.id_negocio,
            'costo_acceso', OLD.costo_acceso,
            'dificultad', OLD.dificultad,
            'recomendaciones', OLD.recomendaciones,
            'abierto_24_horas', OLD.abierto_24_horas
        ),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `usuario_roles`
--

DROP TABLE IF EXISTS `usuario_roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario_roles` (
  `id_usuario` int NOT NULL,
  `id_rol` int NOT NULL,
  PRIMARY KEY (`id_usuario`,`id_rol`),
  KEY `id_rol` (`id_rol`),
  CONSTRAINT `usuario_roles_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE,
  CONSTRAINT `usuario_roles_ibfk_2` FOREIGN KEY (`id_rol`) REFERENCES `roles` (`id_rol`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario_roles`
--

LOCK TABLES `usuario_roles` WRITE;
/*!40000 ALTER TABLE `usuario_roles` DISABLE KEYS */;
INSERT INTO `usuario_roles` VALUES (1,1),(3,2),(4,2),(2,3),(4,3);
/*!40000 ALTER TABLE `usuario_roles` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_usuario_roles_after_insert` AFTER INSERT ON `usuario_roles` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'INSERT',
        'usuario_roles',
        CONCAT(NEW.id_usuario, '-', NEW.id_rol),
        NULL,
        JSON_OBJECT('id_usuario', NEW.id_usuario, 'id_rol', NEW.id_rol)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_usuario_roles_after_update` AFTER UPDATE ON `usuario_roles` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'UPDATE',
        'usuario_roles',
        CONCAT(NEW.id_usuario, '-', NEW.id_rol),
        JSON_OBJECT('id_usuario', OLD.id_usuario, 'id_rol', OLD.id_rol),
        JSON_OBJECT('id_usuario', NEW.id_usuario, 'id_rol', NEW.id_rol)
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_usuario_roles_after_delete` AFTER DELETE ON `usuario_roles` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, OLD.id_usuario),
        COALESCE(@usuario_nombre, CURRENT_USER()),
        'DELETE',
        'usuario_roles',
        CONCAT(OLD.id_usuario, '-', OLD.id_rol),
        JSON_OBJECT('id_usuario', OLD.id_usuario, 'id_rol', OLD.id_rol),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `nombre_completo` varchar(100) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `foto_perfil` varchar(255) DEFAULT NULL,
  `status` enum('activo','inactivo') NOT NULL DEFAULT 'activo',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id_usuario`),
  UNIQUE KEY `correo` (`correo`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'Panecitow','panecitow@gmail.com','$2b$10$SMe/ux3TCA5GSDo.sXLSNO4SA0qD1aivl2OrYhWeFExaACyya0vhm','https://i.pinimg.com/736x/9e/07/3b/9e073bbd735d77086621d81dffce4453.jpg','activo','2026-11-26 23:19:34','2026-11-27 01:29:23',NULL),(2,'Hatsune Miku','miku@gmail.com','$2a$12$Cc.PMsiYcEFpihmtXDEKfOUSut8TqmUbf8G3N7feDL1to1faGQcP2','https://i.pinimg.com/originals/d9/fa/c3/d9fac3d552659e888bbecbd20b12f160.jpg','activo','2026-11-26 23:19:34','2026-11-27 00:04:57',NULL),(3,'Boing de Mango','mango@gmail.com','$2a$12$Cc.PMsiYcEFpihmtXDEKfOUSut8TqmUbf8G3N7feDL1to1faGQcP2','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpjmuUspYoLAVMXGojM7K_0dEIXPm7tIJm30DMDsFVxDOt8bzhFpdsF0U_&s=10','activo','2026-11-26 23:19:34','2026-11-27 00:04:57',NULL),(4,'Usuario Prueba','test-register-639313334595314032@pivot.test','$2b$2a$12$Cc.PMsiYcEFpihmtXDEKfOUSut8TqmUbf8G3N7feDL1to1faGQcP2','default.jpg','activo','2026-11-26 23:44:19','2026-11-27 00:02:23',NULL);
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_usuarios_after_insert` AFTER INSERT ON `usuarios` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.id_usuario),
        COALESCE(@usuario_nombre, NEW.nombre_completo, CURRENT_USER()),
        'INSERT',
        'usuarios',
        NEW.id_usuario,
        NULL,
        JSON_OBJECT(
            'id_usuario', NEW.id_usuario,
            'nombre_completo', NEW.nombre_completo,
            'correo', NEW.correo,
            'foto_perfil', NEW.foto_perfil,
            'status', NEW.status,
            'password_definido', (NEW.password_hash IS NOT NULL),
            'deleted_at', NEW.deleted_at
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_usuarios_after_update` AFTER UPDATE ON `usuarios` FOR EACH ROW BEGIN
    DECLARE v_accion VARCHAR(20);
    
    IF (OLD.deleted_at IS NULL AND NEW.deleted_at IS NOT NULL) OR (OLD.status = 'activo' AND NEW.status = 'inactivo') THEN
        SET v_accion = 'SOFT_DELETE';
    ELSEIF (OLD.deleted_at IS NOT NULL AND NEW.deleted_at IS NULL) OR (OLD.status = 'inactivo' AND NEW.status = 'activo') THEN
        SET v_accion = 'RESTORE';
    ELSE
        SET v_accion = 'UPDATE';
    END IF;

    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, NEW.id_usuario),
        COALESCE(@usuario_nombre, NEW.nombre_completo, CURRENT_USER()),
        v_accion,
        'usuarios',
        NEW.id_usuario,
        JSON_OBJECT(
            'id_usuario', OLD.id_usuario,
            'nombre_completo', OLD.nombre_completo,
            'correo', OLD.correo,
            'foto_perfil', OLD.foto_perfil,
            'status', OLD.status,
            'deleted_at', OLD.deleted_at
        ),
        JSON_OBJECT(
            'id_usuario', NEW.id_usuario,
            'nombre_completo', NEW.nombre_completo,
            'correo', NEW.correo,
            'foto_perfil', NEW.foto_perfil,
            'status', NEW.status,
            'password_cambiado', (OLD.password_hash <> NEW.password_hash),
            'deleted_at', NEW.deleted_at
        )
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_usuarios_after_delete` AFTER DELETE ON `usuarios` FOR EACH ROW BEGIN
    INSERT INTO pivot_db.auditoria_logs (
        id_usuario, usuario_nombre, accion, nombre_tabla, record_id, datos_anteriores, datos_nuevos
    )
    VALUES (
        COALESCE(@usuario_id, OLD.id_usuario),
        COALESCE(@usuario_nombre, OLD.nombre_completo, CURRENT_USER()),
        'DELETE',
        'usuarios',
        OLD.id_usuario,
        JSON_OBJECT(
            'id_usuario', OLD.id_usuario,
            'nombre_completo', OLD.nombre_completo,
            'correo', OLD.correo,
            'foto_perfil', OLD.foto_perfil,
            'status', OLD.status,
            'deleted_at', OLD.deleted_at
        ),
        NULL
    );
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Temporary view structure for view `vw_trazabilidad_amenidades`
--

DROP TABLE IF EXISTS `vw_trazabilidad_amenidades`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_amenidades`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_amenidades` AS SELECT 
 1 AS `id_log`,
 1 AS `id_amenidad`,
 1 AS `accion`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `nombre_anterior`,
 1 AS `nombre_nuevo`,
 1 AS `icono_anterior`,
 1 AS `icono_nuevo`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_categorias`
--

DROP TABLE IF EXISTS `vw_trazabilidad_categorias`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_categorias`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_categorias` AS SELECT 
 1 AS `id_log`,
 1 AS `id_categoria`,
 1 AS `accion`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `nombre_anterior`,
 1 AS `nombre_nuevo`,
 1 AS `icono_anterior`,
 1 AS `icono_nuevo`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_favoritos`
--

DROP TABLE IF EXISTS `vw_trazabilidad_favoritos`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_favoritos`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_favoritos` AS SELECT 
 1 AS `id_log`,
 1 AS `id_compuesto`,
 1 AS `accion`,
 1 AS `id_usuario_favorito`,
 1 AS `id_negocio_favorito`,
 1 AS `fecha_agregado_anterior`,
 1 AS `fecha_agregado_nueva`,
 1 AS `ejecutado_por`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_galeria_negocio`
--

DROP TABLE IF EXISTS `vw_trazabilidad_galeria_negocio`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_galeria_negocio`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_galeria_negocio` AS SELECT 
 1 AS `id_log`,
 1 AS `id_foto`,
 1 AS `id_negocio`,
 1 AS `accion`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `ruta_foto_anterior`,
 1 AS `ruta_foto_nueva`,
 1 AS `es_portada_anterior`,
 1 AS `es_portada_nueva`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_hoteles`
--

DROP TABLE IF EXISTS `vw_trazabilidad_hoteles`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_hoteles`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_hoteles` AS SELECT 
 1 AS `id_log`,
 1 AS `id_negocio`,
 1 AS `accion`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `precio_anterior`,
 1 AS `precio_nuevo`,
 1 AS `check_in_anterior`,
 1 AS `check_in_nuevo`,
 1 AS `check_out_anterior`,
 1 AS `check_out_nuevo`,
 1 AS `estrellas_anterior`,
 1 AS `estrellas_nuevo`,
 1 AS `abierto_24h_anterior`,
 1 AS `abierto_24h_nuevo`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_negocio_amenidades`
--

DROP TABLE IF EXISTS `vw_trazabilidad_negocio_amenidades`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_negocio_amenidades`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_negocio_amenidades` AS SELECT 
 1 AS `id_log`,
 1 AS `id_compuesto`,
 1 AS `accion`,
 1 AS `id_negocio_anterior`,
 1 AS `id_negocio_nuevo`,
 1 AS `id_amenidad_anterior`,
 1 AS `id_amenidad_nueva`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_negocios`
--

DROP TABLE IF EXISTS `vw_trazabilidad_negocios`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_negocios`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_negocios` AS SELECT 
 1 AS `id_log`,
 1 AS `id_negocio`,
 1 AS `accion`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `nombre_anterior`,
 1 AS `nombre_nuevo`,
 1 AS `estado_anterior`,
 1 AS `estado_nuevo`,
 1 AS `razon_rechazo_nueva`,
 1 AS `aprobado_por_id`,
 1 AS `deleted_at_anterior`,
 1 AS `deleted_at_nuevo`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_resenas`
--

DROP TABLE IF EXISTS `vw_trazabilidad_resenas`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_resenas`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_resenas` AS SELECT 
 1 AS `id_log`,
 1 AS `id_resena`,
 1 AS `id_negocio`,
 1 AS `accion`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `calificacion_anterior`,
 1 AS `calificacion_nueva`,
 1 AS `comentario_anterior`,
 1 AS `comentario_nuevo`,
 1 AS `status_anterior`,
 1 AS `status_nuevo`,
 1 AS `deleted_at_anterior`,
 1 AS `deleted_at_nuevo`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_restaurantes`
--

DROP TABLE IF EXISTS `vw_trazabilidad_restaurantes`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_restaurantes`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_restaurantes` AS SELECT 
 1 AS `id_log`,
 1 AS `id_negocio`,
 1 AS `accion`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `tipo_comida_anterior`,
 1 AS `tipo_comida_nuevo`,
 1 AS `apertura_anterior`,
 1 AS `apertura_nueva`,
 1 AS `cierre_anterior`,
 1 AS `cierre_nuevo`,
 1 AS `domicilio_anterior`,
 1 AS `domicilio_nuevo`,
 1 AS `abierto_24h_anterior`,
 1 AS `abierto_24h_nuevo`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_roles`
--

DROP TABLE IF EXISTS `vw_trazabilidad_roles`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_roles`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_roles` AS SELECT 
 1 AS `id_log`,
 1 AS `id_rol`,
 1 AS `accion`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `nombre_anterior`,
 1 AS `nombre_nuevo`,
 1 AS `descripcion_anterior`,
 1 AS `descripcion_nueva`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_sitios_turisticos`
--

DROP TABLE IF EXISTS `vw_trazabilidad_sitios_turisticos`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_sitios_turisticos`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_sitios_turisticos` AS SELECT 
 1 AS `id_log`,
 1 AS `id_negocio`,
 1 AS `accion`,
 1 AS `id_usuario`,
 1 AS `usuario_nombre`,
 1 AS `costo_acceso_anterior`,
 1 AS `costo_acceso_nuevo`,
 1 AS `dificultad_anterior`,
 1 AS `dificultad_nueva`,
 1 AS `recomendaciones_anteriores`,
 1 AS `recomendaciones_nuevas`,
 1 AS `abierto_24h_anterior`,
 1 AS `abierto_24h_nuevo`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_usuario_roles`
--

DROP TABLE IF EXISTS `vw_trazabilidad_usuario_roles`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_usuario_roles`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_usuario_roles` AS SELECT 
 1 AS `id_log`,
 1 AS `id_compuesto`,
 1 AS `accion`,
 1 AS `id_usuario_afectado_anterior`,
 1 AS `id_usuario_afectado_nuevo`,
 1 AS `id_rol_anterior`,
 1 AS `id_rol_nuevo`,
 1 AS `ejecutado_por_id`,
 1 AS `ejecutado_por_nombre`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_trazabilidad_usuarios`
--

DROP TABLE IF EXISTS `vw_trazabilidad_usuarios`;
/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_usuarios`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_trazabilidad_usuarios` AS SELECT 
 1 AS `id_log`,
 1 AS `id_usuario_afectado`,
 1 AS `accion`,
 1 AS `ejecutado_por_id`,
 1 AS `ejecutado_por_nombre`,
 1 AS `nombre_anterior`,
 1 AS `nombre_nuevo`,
 1 AS `correo_anterior`,
 1 AS `correo_nuevo`,
 1 AS `foto_anterior`,
 1 AS `foto_nueva`,
 1 AS `status_anterior`,
 1 AS `status_nuevo`,
 1 AS `cambio_password`,
 1 AS `deleted_at_anterior`,
 1 AS `deleted_at_nuevo`,
 1 AS `fecha_accion`*/;
SET character_set_client = @saved_cs_client;

--
-- Dumping events for database 'pivot_db'
--

--
-- Dumping routines for database 'pivot_db'
--

--
-- Final view structure for view `vw_trazabilidad_amenidades`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_amenidades`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_amenidades` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_amenidad`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.nombre')) AS `nombre_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.nombre')) AS `nombre_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.icono')) AS `icono_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.icono')) AS `icono_nuevo`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'amenidades') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_categorias`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_categorias`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_categorias` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_categoria`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.nombre')) AS `nombre_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.nombre')) AS `nombre_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.icono')) AS `icono_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.icono')) AS `icono_nuevo`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'categorias') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_favoritos`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_favoritos`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_favoritos` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_compuesto`,`auditoria_logs`.`accion` AS `accion`,coalesce(json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.id_usuario')),json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.id_usuario'))) AS `id_usuario_favorito`,coalesce(json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.id_negocio')),json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.id_negocio'))) AS `id_negocio_favorito`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.fecha_agregado')) AS `fecha_agregado_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.fecha_agregado')) AS `fecha_agregado_nueva`,`auditoria_logs`.`usuario_nombre` AS `ejecutado_por`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'favoritos') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_galeria_negocio`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_galeria_negocio`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_galeria_negocio` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_foto`,coalesce(json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.id_negocio')),json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.id_negocio'))) AS `id_negocio`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.ruta_foto')) AS `ruta_foto_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.ruta_foto')) AS `ruta_foto_nueva`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.es_portada')) AS `es_portada_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.es_portada')) AS `es_portada_nueva`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'galeria_negocio') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_hoteles`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_hoteles`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_hoteles` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_negocio`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.precio_por_noche')) AS `precio_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.precio_por_noche')) AS `precio_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.hora_check_in')) AS `check_in_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.hora_check_in')) AS `check_in_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.hora_check_out')) AS `check_out_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.hora_check_out')) AS `check_out_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.estrellas')) AS `estrellas_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.estrellas')) AS `estrellas_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.abierto_24_horas')) AS `abierto_24h_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.abierto_24_horas')) AS `abierto_24h_nuevo`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'hoteles') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_negocio_amenidades`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_negocio_amenidades`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_negocio_amenidades` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_compuesto`,`auditoria_logs`.`accion` AS `accion`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.id_negocio')) AS `id_negocio_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.id_negocio')) AS `id_negocio_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.id_amenidad')) AS `id_amenidad_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.id_amenidad')) AS `id_amenidad_nueva`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'negocio_amenidades') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_negocios`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_negocios`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_negocios` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_negocio`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.nombre_negocio')) AS `nombre_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.nombre_negocio')) AS `nombre_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.estado')) AS `estado_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.estado')) AS `estado_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.razon_rechazo')) AS `razon_rechazo_nueva`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.aprobado_por')) AS `aprobado_por_id`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.deleted_at')) AS `deleted_at_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.deleted_at')) AS `deleted_at_nuevo`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'negocios') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_resenas`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_resenas`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_resenas` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_resena`,coalesce(json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.id_negocio')),json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.id_negocio'))) AS `id_negocio`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.calificacion')) AS `calificacion_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.calificacion')) AS `calificacion_nueva`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.comentario')) AS `comentario_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.comentario')) AS `comentario_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.status')) AS `status_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.status')) AS `status_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.deleted_at')) AS `deleted_at_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.deleted_at')) AS `deleted_at_nuevo`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'resenas') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_restaurantes`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_restaurantes`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_restaurantes` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_negocio`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.tipo_comida')) AS `tipo_comida_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.tipo_comida')) AS `tipo_comida_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.horario_apertura')) AS `apertura_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.horario_apertura')) AS `apertura_nueva`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.horario_cierre')) AS `cierre_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.horario_cierre')) AS `cierre_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.servicio_domicilio')) AS `domicilio_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.servicio_domicilio')) AS `domicilio_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.abierto_24_horas')) AS `abierto_24h_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.abierto_24_horas')) AS `abierto_24h_nuevo`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'restaurantes') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_roles`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_roles`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_roles` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_rol`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.nombre')) AS `nombre_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.nombre')) AS `nombre_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.descripcion')) AS `descripcion_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.descripcion')) AS `descripcion_nueva`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'roles') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_sitios_turisticos`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_sitios_turisticos`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_sitios_turisticos` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_negocio`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `id_usuario`,`auditoria_logs`.`usuario_nombre` AS `usuario_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.costo_acceso')) AS `costo_acceso_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.costo_acceso')) AS `costo_acceso_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.dificultad')) AS `dificultad_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.dificultad')) AS `dificultad_nueva`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.recomendaciones')) AS `recomendaciones_anteriores`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.recomendaciones')) AS `recomendaciones_nuevas`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.abierto_24_horas')) AS `abierto_24h_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.abierto_24_horas')) AS `abierto_24h_nuevo`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'sitios_turisticos') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_usuario_roles`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_usuario_roles`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_usuario_roles` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_compuesto`,`auditoria_logs`.`accion` AS `accion`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.id_usuario')) AS `id_usuario_afectado_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.id_usuario')) AS `id_usuario_afectado_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.id_rol')) AS `id_rol_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.id_rol')) AS `id_rol_nuevo`,`auditoria_logs`.`id_usuario` AS `ejecutado_por_id`,`auditoria_logs`.`usuario_nombre` AS `ejecutado_por_nombre`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'usuario_roles') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_trazabilidad_usuarios`
--

/*!50001 DROP VIEW IF EXISTS `vw_trazabilidad_usuarios`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_trazabilidad_usuarios` AS select `auditoria_logs`.`id_log` AS `id_log`,`auditoria_logs`.`record_id` AS `id_usuario_afectado`,`auditoria_logs`.`accion` AS `accion`,`auditoria_logs`.`id_usuario` AS `ejecutado_por_id`,`auditoria_logs`.`usuario_nombre` AS `ejecutado_por_nombre`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.nombre_completo')) AS `nombre_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.nombre_completo')) AS `nombre_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.correo')) AS `correo_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.correo')) AS `correo_nuevo`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.foto_perfil')) AS `foto_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.foto_perfil')) AS `foto_nueva`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.status')) AS `status_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.status')) AS `status_nuevo`,json_extract(`auditoria_logs`.`datos_nuevos`,'$.password_cambiado') AS `cambio_password`,json_unquote(json_extract(`auditoria_logs`.`datos_anteriores`,'$.deleted_at')) AS `deleted_at_anterior`,json_unquote(json_extract(`auditoria_logs`.`datos_nuevos`,'$.deleted_at')) AS `deleted_at_nuevo`,`auditoria_logs`.`fecha_accion` AS `fecha_accion` from `auditoria_logs` where (`auditoria_logs`.`nombre_tabla` = 'usuarios') order by `auditoria_logs`.`fecha_accion` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-12 18:18:25
