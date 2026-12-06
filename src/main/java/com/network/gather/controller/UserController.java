package com.network.gather.controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;
import java.util.HashMap;
@RestController
public class UserController {
    @GetMapping("/api/users")
    public Map<String,Object> getUsers(){
        Map<String, Object> user=new HashMap<>();
        user.put("id",1);
        user.put("username","ozge");
        user.put("email","ozge@example.com");
        return user;
    }
}
