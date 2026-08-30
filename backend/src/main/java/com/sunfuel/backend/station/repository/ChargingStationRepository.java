package com.sunfuel.backend.station.repository;

import com.sunfuel.backend.station.entity.ChargingStation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ChargingStationRepository
        extends JpaRepository<ChargingStation, UUID> {

    List<ChargingStation> findByCityIgnoreCase(String city);

    List<ChargingStation> findByStatus(String status);
}
