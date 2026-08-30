package com.sunfuel.backend.station.controller;

import com.sunfuel.backend.station.dto.ChargingStationResponse;
import com.sunfuel.backend.station.service.ChargingStationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/charging-stations")
public class ChargingStationController {

    private final ChargingStationService service;

    public ChargingStationController(ChargingStationService service) {
        this.service = service;
    }

    @GetMapping
    public List<ChargingStationResponse> getStations(
            @RequestParam(required = false) String city
    ) {
        return service.getStations(city);
    }
}
