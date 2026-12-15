window.PIVOT_PORTFOLIO=window.PIVOT_PORTFOLIO||{};
window.PIVOT_PORTFOLIO.schema=[
  {
    "name": "amenidades",
    "columns": [
      {
        "name": "id_amenidad",
        "type": "int",
        "constraint": "NOT NULL ? AUTO_INCREMENT"
      },
      {
        "name": "nombre",
        "type": "varchar(50)",
        "constraint": "NOT NULL ? UNIQUE"
      },
      {
        "name": "icono",
        "type": "varchar(50)",
        "constraint": "NULL ? DEFAULT NULL"
      }
    ]
  },
  {
    "name": "auditoria_logs",
    "columns": [
      {
        "name": "id_log",
        "type": "bigint",
        "constraint": "NOT NULL ? AUTO_INCREMENT"
      },
      {
        "name": "id_usuario",
        "type": "int",
        "constraint": "NULL ? DEFAULT NULL ? FK ? usuarios.id_usuario"
      },
      {
        "name": "usuario_nombre",
        "type": "varchar(100)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "accion",
        "type": "varchar(20)",
        "constraint": "NOT NULL"
      },
      {
        "name": "nombre_tabla",
        "type": "varchar(50)",
        "constraint": "NOT NULL"
      },
      {
        "name": "record_id",
        "type": "int",
        "constraint": "NOT NULL"
      },
      {
        "name": "datos_anteriores",
        "type": "json",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "datos_nuevos",
        "type": "json",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "fecha_accion",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT CURRENT_TIMESTAMP"
      }
    ]
  },
  {
    "name": "categorias",
    "columns": [
      {
        "name": "id_categoria",
        "type": "int",
        "constraint": "NOT NULL ? AUTO_INCREMENT"
      },
      {
        "name": "nombre",
        "type": "varchar(50)",
        "constraint": "NOT NULL"
      },
      {
        "name": "icono",
        "type": "varchar(50)",
        "constraint": "NULL ? DEFAULT NULL"
      }
    ]
  },
  {
    "name": "favoritos",
    "columns": [
      {
        "name": "id_usuario",
        "type": "int",
        "constraint": "NOT NULL ? FK ? usuarios.id_usuario"
      },
      {
        "name": "id_negocio",
        "type": "int",
        "constraint": "NOT NULL ? FK ? negocios.id_negocio"
      },
      {
        "name": "fecha_agregado",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT CURRENT_TIMESTAMP"
      }
    ]
  },
  {
    "name": "galeria_negocio",
    "columns": [
      {
        "name": "id_foto",
        "type": "int",
        "constraint": "NOT NULL ? AUTO_INCREMENT"
      },
      {
        "name": "id_negocio",
        "type": "int",
        "constraint": "NOT NULL ? FK ? negocios.id_negocio"
      },
      {
        "name": "ruta_foto",
        "type": "varchar(255)",
        "constraint": "NOT NULL"
      },
      {
        "name": "es_portada",
        "type": "tinyint(1)",
        "constraint": "NULL ? DEFAULT '0'"
      }
    ]
  },
  {
    "name": "hoteles",
    "columns": [
      {
        "name": "id_negocio",
        "type": "int",
        "constraint": "NOT NULL ? FK ? negocios.id_negocio"
      },
      {
        "name": "precio_por_noche",
        "type": "decimal(10,2)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "hora_check_in",
        "type": "time",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "hora_check_out",
        "type": "time",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "estrellas",
        "type": "tinyint(1)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "abierto_24_horas",
        "type": "tinyint(1)",
        "constraint": "NOT NULL ? DEFAULT '0'"
      }
    ]
  },
  {
    "name": "negocio_amenidades",
    "columns": [
      {
        "name": "id_negocio",
        "type": "int",
        "constraint": "NOT NULL ? FK ? negocios.id_negocio"
      },
      {
        "name": "id_amenidad",
        "type": "int",
        "constraint": "NOT NULL ? FK ? amenidades.id_amenidad"
      }
    ]
  },
  {
    "name": "negocios",
    "columns": [
      {
        "name": "id_negocio",
        "type": "int",
        "constraint": "NOT NULL ? AUTO_INCREMENT"
      },
      {
        "name": "slug",
        "type": "varchar(100)",
        "constraint": "NOT NULL ? UNIQUE"
      },
      {
        "name": "id_usuario",
        "type": "int",
        "constraint": "NOT NULL ? FK ? usuarios.id_usuario"
      },
      {
        "name": "id_categoria",
        "type": "int",
        "constraint": "NOT NULL ? FK ? categorias.id_categoria"
      },
      {
        "name": "nombre_negocio",
        "type": "varchar(100)",
        "constraint": "NOT NULL"
      },
      {
        "name": "descripcion",
        "type": "text",
        "constraint": "NULL"
      },
      {
        "name": "direccion",
        "type": "varchar(255)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "ubicacion_lat",
        "type": "decimal(10,8)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "ubicacion_lon",
        "type": "decimal(11,8)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "estado",
        "type": "enum('pendiente','aprobado','rechazado')",
        "constraint": "NULL ? DEFAULT 'pendiente'"
      },
      {
        "name": "razon_rechazo",
        "type": "text",
        "constraint": "NULL"
      },
      {
        "name": "aprobado_por",
        "type": "int",
        "constraint": "NULL ? DEFAULT NULL ? FK ? usuarios.id_usuario"
      },
      {
        "name": "fecha_aprobacion",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "created_at",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT CURRENT_TIMESTAMP"
      },
      {
        "name": "updated_at",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT CURRENT_TIMESTAMP ? ON UPDATE CURRENT_TIMESTAMP"
      },
      {
        "name": "deleted_at",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "otras_amenidades",
        "type": "varchar(500)",
        "constraint": "NULL ? DEFAULT NULL"
      }
    ]
  },
  {
    "name": "resenas",
    "columns": [
      {
        "name": "id_resena",
        "type": "int",
        "constraint": "NOT NULL ? AUTO_INCREMENT"
      },
      {
        "name": "id_negocio",
        "type": "int",
        "constraint": "NOT NULL ? FK ? negocios.id_negocio"
      },
      {
        "name": "id_usuario",
        "type": "int",
        "constraint": "NOT NULL ? FK ? usuarios.id_usuario"
      },
      {
        "name": "calificacion",
        "type": "tinyint(1)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "comentario",
        "type": "text",
        "constraint": "NULL"
      },
      {
        "name": "status",
        "type": "enum('activo','inactivo')",
        "constraint": "NOT NULL ? DEFAULT 'activo'"
      },
      {
        "name": "created_at",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT CURRENT_TIMESTAMP"
      },
      {
        "name": "updated_at",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT CURRENT_TIMESTAMP ? ON UPDATE CURRENT_TIMESTAMP"
      },
      {
        "name": "deleted_at",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT NULL"
      }
    ]
  },
  {
    "name": "restaurantes",
    "columns": [
      {
        "name": "id_negocio",
        "type": "int",
        "constraint": "NOT NULL ? FK ? negocios.id_negocio"
      },
      {
        "name": "tipo_comida",
        "type": "varchar(100)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "horario_apertura",
        "type": "time",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "horario_cierre",
        "type": "time",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "servicio_domicilio",
        "type": "tinyint(1)",
        "constraint": "NULL ? DEFAULT '0'"
      },
      {
        "name": "abierto_24_horas",
        "type": "tinyint(1)",
        "constraint": "NOT NULL ? DEFAULT '0'"
      }
    ]
  },
  {
    "name": "roles",
    "columns": [
      {
        "name": "id_rol",
        "type": "int",
        "constraint": "NOT NULL ? AUTO_INCREMENT"
      },
      {
        "name": "nombre",
        "type": "varchar(50)",
        "constraint": "NOT NULL ? UNIQUE"
      },
      {
        "name": "descripcion",
        "type": "text",
        "constraint": "NULL"
      }
    ]
  },
  {
    "name": "sitios_turisticos",
    "columns": [
      {
        "name": "id_negocio",
        "type": "int",
        "constraint": "NOT NULL ? FK ? negocios.id_negocio"
      },
      {
        "name": "costo_acceso",
        "type": "decimal(10,2)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "dificultad",
        "type": "enum('baja','media','alta')",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "recomendaciones",
        "type": "text",
        "constraint": "NULL"
      },
      {
        "name": "abierto_24_horas",
        "type": "tinyint(1)",
        "constraint": "NOT NULL ? DEFAULT '0'"
      }
    ]
  },
  {
    "name": "usuario_roles",
    "columns": [
      {
        "name": "id_usuario",
        "type": "int",
        "constraint": "NOT NULL ? FK ? usuarios.id_usuario"
      },
      {
        "name": "id_rol",
        "type": "int",
        "constraint": "NOT NULL ? FK ? roles.id_rol"
      }
    ]
  },
  {
    "name": "usuarios",
    "columns": [
      {
        "name": "id_usuario",
        "type": "int",
        "constraint": "NOT NULL ? AUTO_INCREMENT"
      },
      {
        "name": "nombre_completo",
        "type": "varchar(100)",
        "constraint": "NOT NULL"
      },
      {
        "name": "correo",
        "type": "varchar(100)",
        "constraint": "NOT NULL ? UNIQUE"
      },
      {
        "name": "password_hash",
        "type": "varchar(255)",
        "constraint": "NOT NULL"
      },
      {
        "name": "foto_perfil",
        "type": "varchar(255)",
        "constraint": "NULL ? DEFAULT NULL"
      },
      {
        "name": "status",
        "type": "enum('activo','inactivo')",
        "constraint": "NOT NULL ? DEFAULT 'activo'"
      },
      {
        "name": "created_at",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT CURRENT_TIMESTAMP"
      },
      {
        "name": "updated_at",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT CURRENT_TIMESTAMP ? ON UPDATE CURRENT_TIMESTAMP"
      },
      {
        "name": "deleted_at",
        "type": "timestamp",
        "constraint": "NULL ? DEFAULT NULL"
      }
    ]
  }
];
