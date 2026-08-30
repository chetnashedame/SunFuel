CREATE TABLE charging_sessions (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    charging_station_id UUID NOT NULL,
    status VARCHAR(30) NOT NULL,
    started_at TIMESTAMP WITH TIME ZONE NOT NULL,
    ended_at TIMESTAMP WITH TIME ZONE,
    energy_kwh DECIMAL(10,3),
    cost DECIMAL(10,2),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_charging_sessions_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_charging_sessions_station
        FOREIGN KEY (charging_station_id) REFERENCES charging_stations(id) ON DELETE RESTRICT,
    CONSTRAINT ck_charging_sessions_status
        CHECK (status IN ('ACTIVE', 'COMPLETED', 'CANCELLED')),
    CONSTRAINT ck_charging_sessions_energy_kwh
        CHECK (energy_kwh IS NULL OR energy_kwh >= 0),
    CONSTRAINT ck_charging_sessions_cost
        CHECK (cost IS NULL OR cost >= 0)
);

CREATE INDEX idx_charging_sessions_user_id ON charging_sessions(user_id);
CREATE INDEX idx_charging_sessions_station_id ON charging_sessions(charging_station_id);
CREATE INDEX idx_charging_sessions_status ON charging_sessions(status);
CREATE INDEX idx_charging_sessions_user_status ON charging_sessions(user_id, status);
