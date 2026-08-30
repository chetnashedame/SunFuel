package com.sunfuel.backend.station.service;

import com.sunfuel.backend.station.dto.ChargingStationResponse;
import com.sunfuel.backend.station.entity.ChargingStation;
import com.sunfuel.backend.station.repository.ChargingStationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ChargingStationService {

    private final ChargingStationRepository repository;

    public ChargingStationService(ChargingStationRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<ChargingStationResponse> getStations(String city) {
        List<ChargingStation> stations;

        if (city == null || city.isBlank()) {
            stations = repository.findAll();
        } else {
            stations = repository.findByCityIgnoreCase(city.trim());
        }

        return stations.stream()
                .map(this::toResponse)
                .toList();
    }

    private ChargingStationResponse toResponse(ChargingStation station) {
        return new ChargingStationResponse(
                station.getId(),
                station.getName(),
                station.getAddress(),
                station.getCity(),
                station.getLatitude(),
                station.getLongitude(),
                station.getStatus(),
                station.getChargerType(),
                station.getPowerKw(),
                station.getTotalPorts(),
                station.getAvailablePorts()
        );
    }
}
