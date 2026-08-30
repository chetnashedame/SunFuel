CREATE TABLE charging_stations (
    id UUID PRIMARY KEY,

    name VARCHAR(150) NOT NULL,

    address VARCHAR(255) NOT NULL,

    city VARCHAR(100) NOT NULL,

    latitude DOUBLE PRECISION NOT NULL,

    longitude DOUBLE PRECISION NOT NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'AVAILABLE',

    charger_type VARCHAR(50) NOT NULL,

    power_kw DECIMAL(8,2) NOT NULL,

    total_ports INTEGER NOT NULL,

    available_ports INTEGER NOT NULL,

    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT ck_charging_stations_power
        CHECK (power_kw > 0),

    CONSTRAINT ck_charging_stations_ports
        CHECK (
            total_ports > 0
            AND available_ports >= 0
            AND available_ports <= total_ports
        ),

    CONSTRAINT ck_charging_stations_status
        CHECK (
            status IN ('AVAILABLE', 'BUSY', 'OFFLINE')
        )
);

CREATE INDEX idx_charging_stations_city
    ON charging_stations(city);

CREATE INDEX idx_charging_stations_status
    ON charging_stations(status);

CREATE INDEX idx_charging_stations_location
    ON charging_stations(latitude, longitude);
