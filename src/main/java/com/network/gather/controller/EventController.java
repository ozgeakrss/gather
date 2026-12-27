package com.network.gather.controller;
import com.network.gather.entity.Event;
import com.network.gather.service.EventService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/events")
public class EventController {
    private final EventService eventService;
    public EventController(EventService eventService){
        this.eventService=eventService;
    }
    @PostMapping
    public Event createEvent(@RequestBody Event event){
        return eventService.createEvent(event);
    }
    @GetMapping
    public List<Event> getAllEvents(){
        return eventService.getAllEvents();
    }
    @PutMapping
    public Event updateEvent(@PathVariable Long id, @RequestBody Event event){
        return eventService.updateEvent(id,event);
    }
    @DeleteMapping
    public void deleteEvent(@PathVariable Long id){
        eventService.deleteEvent(id);
    }
}

