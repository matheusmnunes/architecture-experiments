-- ============================================================
--  Parameter tables
-- ============================================================

CREATE TABLE parameter_translation (
    id          INT             NOT NULL AUTO_INCREMENT,
    text        VARCHAR(255)    NOT NULL,
    lang        VARCHAR(10)     NOT NULL,
    i18n_id     INT             NOT NULL,
    namespace   VARCHAR(100)    NOT NULL,
    erased      TINYINT(1)      NOT NULL DEFAULT 0,
    CONSTRAINT parameter_translation_pk PRIMARY KEY (id),
    UNIQUE KEY parameter_translation_i18n_id_IDX (i18n_id, lang)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE address_type_params (
    id          INT             NOT NULL AUTO_INCREMENT,
    /*text        VARCHAR(60)     NOT NULL,
    code        VARCHAR(20)     NOT NULL,*/
    i18n_id     INT             NOT NULL,
    erased      TINYINT(1)      NOT NULL DEFAULT 0,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE phone_type_params (
    id          INT             NOT NULL AUTO_INCREMENT,
    /*text        VARCHAR(60)     NOT NULL,
    code        VARCHAR(20)     NOT NULL,*/
    i18n_id     INT             NOT NULL,
    erased      TINYINT(1)      NOT NULL DEFAULT 0,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
--  States and cities
-- ============================================================

CREATE TABLE states_params (
    id          INT             NOT NULL AUTO_INCREMENT,
    text        VARCHAR(100)    NOT NULL,
    uf          CHAR(2)         NOT NULL,
    erased      TINYINT(1)      NOT NULL DEFAULT 0,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE cities_params (
    id          INT             NOT NULL AUTO_INCREMENT,
    state_id    INT             NOT NULL,
    text        VARCHAR(100)    NOT NULL,
    ibge_code   CHAR(7)             NULL,
    erased      TINYINT(1)      NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    CONSTRAINT fk_city_state
        FOREIGN KEY (state_id) REFERENCES states_params (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
--  Main table
-- ============================================================

CREATE TABLE clients (
    id              INT             NOT NULL AUTO_INCREMENT,
    name            VARCHAR(150)    NOT NULL,
    email           VARCHAR(150)    NOT NULL,
    cpf_cnpj        VARCHAR(18)         NULL,
    person_type     CHAR(1)         NOT NULL DEFAULT 'F',  -- F = Física, J = Jurídica
    birth_date      DATE                NULL,
    active          TINYINT(1)      NOT NULL DEFAULT 1,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at      TIMESTAMP       NULL DEFAULT NULL,
    erased          TINYINT(1)      NOT NULL DEFAULT 0,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

DELIMITER $$

CREATE TRIGGER TR_clients_update_deleted_at
BEFORE UPDATE ON clients
FOR EACH ROW
BEGIN
  IF NEW.erased = 1 AND OLD.erased = 0 THEN
    SET NEW.deleted_at = NOW();
  END IF;

  IF NEW.erased = 0 THEN
    SET NEW.deleted_at = NULL;
  END IF;
END$$

DELIMITER ;

-- ============================================================
--  Addresses
-- ============================================================

CREATE TABLE clients_addresses (
    id              INT             NOT NULL AUTO_INCREMENT,
    client_id       INT             NOT NULL,
    address_type_id INT                 NULL,
    street          VARCHAR(200)    NOT NULL,
    number          VARCHAR(10)         NULL,
    complement      VARCHAR(100)        NULL,
    reference       VARCHAR(150)        NULL,
    zip_code        CHAR(8)             NULL,
    city_id         INT                 NULL,
    state_id        INT                 NULL,
    erased          TINYINT(1)      NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    CONSTRAINT fk_addr_client
        FOREIGN KEY (client_id)       REFERENCES clients (id),
    CONSTRAINT fk_addr_type
        FOREIGN KEY (address_type_id) REFERENCES address_type_params (id),
    CONSTRAINT fk_addr_city
        FOREIGN KEY (city_id)         REFERENCES cities_params (id),
    CONSTRAINT fk_addr_state
        FOREIGN KEY (state_id)        REFERENCES states_params (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
--  Phones
-- ============================================================

CREATE TABLE clients_phones (
    id              INT             NOT NULL AUTO_INCREMENT,
    client_id       INT             NOT NULL,
    phone_type_id   INT                 NULL,
    number          VARCHAR(20)     NOT NULL,
    main            TINYINT(1)      NOT NULL DEFAULT 0,
    erased          TINYINT(1)      NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    CONSTRAINT fk_phone_client
        FOREIGN KEY (client_id)    REFERENCES clients (id),
    CONSTRAINT fk_phone_type
        FOREIGN KEY (phone_type_id) REFERENCES phone_type_params (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
--  Seed data — parameters
-- ============================================================

INSERT INTO parameter_translation (text, lang, i18n_id, namespace, erased) VALUES
-- BILLING
('Cobrança / Faturamento', 'pt-BR', 4, 'address_type_params', 0),
('Billing', 'en', 4, 'address_type_params', 0),
('Rechnungsadresse', 'de', 4, 'address_type_params', 0),
('Facturación', 'es', 4, 'address_type_params', 0),

-- DELIVERY
('Entrega', 'pt-BR', 5, 'address_type_params', 0),
('Delivery', 'en-US', 5, 'address_type_params', 0),
('Lieferadresse', 'de-DE', 5, 'address_type_params', 0),
('Entrega', 'es-ES', 5, 'address_type_params', 0),

-- NONE
('Sem classificação', 'pt-BR', 6, 'address_type_params', 0),
('Unclassified', 'en-US', 6, 'address_type_params', 0),
('Nicht klassifiziert', 'de-DE', 6, 'address_type_params', 0),
('Sin clasificación', 'es-ES', 6, 'address_type_params', 0);

INSERT INTO address_type_params (id, i18n_id) VALUES
    (1, 4), -- Cobrança / Faturamento
    (2, 5), -- Entrega
    (3, 6); -- Sem classificação

INSERT INTO parameter_translation (text, lang, i18n_id, namespace, erased) VALUES
-- MOBILE
('Celular', 'pt-BR', 1, 'phone_type_params', 0),
('Mobile', 'en-US', 1, 'phone_type_params', 0),
('Handy', 'de-DE', 1, 'phone_type_params', 0),
('Celular', 'es-ES', 1, 'phone_type_params', 0),

-- LANDLINE
('Fixo', 'pt-BR', 2, 'phone_type_params', 0),
('Landline', 'en-US', 2, 'phone_type_params', 0),
('Festnetz', 'de-DE', 2, 'phone_type_params', 0),
('Teléfono fijo', 'es-ES', 2, 'phone_type_params', 0),

-- BUSINESS
('Comercial', 'pt-BR', 3, 'phone_type_params', 0),
('Business', 'en-US', 3, 'phone_type_params', 0),
('Geschäftlich', 'de-DE', 3, 'phone_type_params', 0),
('Comercial', 'es-ES', 3, 'phone_type_params', 0);

INSERT INTO phone_type_params (id, i18n_id) VALUES
    (1, 1), -- Celular
    (2, 2), -- Fixo
    (3, 3); -- Comercial


-- ============================================================
--  REPORT TEMPLATE
-- ============================================================
    
CREATE TABLE `clients_report_templates` (
  `id` int NOT NULL AUTO_INCREMENT,
  `html` text COLLATE utf8mb4_general_ci,
  `erased` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


CREATE TABLE clients_footer_templates (
	id INT auto_increment NOT NULL,
	html TEXT DEFAULT NULL NULL,
	erased TINYINT(1) DEFAULT 0 NULL,
	CONSTRAINT `PRIMARY` PRIMARY KEY (id)
)
ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE clients_header_templates (
	id int auto_increment NOT NULL,
	html text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL,
	erased tinyint(1) DEFAULT 0 NULL,
	CONSTRAINT `PRIMARY` PRIMARY KEY (id)
)
ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
