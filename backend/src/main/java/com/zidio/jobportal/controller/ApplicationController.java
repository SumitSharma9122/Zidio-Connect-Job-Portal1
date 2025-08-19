package com.zidio.jobportal.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.zidio.jobportal.models.Application;
import com.zidio.jobportal.service.ApplicationService;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @GetMapping
    public List<Application> getAllApplications() {
        return applicationService.getAllApplications();
    }

    @PostMapping
    public Application applyToJob(@RequestBody Application application) {
        return applicationService.applyToJob(application);
    }

    @GetMapping("/user/{userId}")
    public List<Application> getByUser(@PathVariable int userId) {
        return applicationService.getApplicationsByUserId(userId);
    }

    @GetMapping("/job/{jobId}")
    public List<Application> getByJob(@PathVariable int jobId) {
        return applicationService.getApplicationsByJobId(jobId);
    }
}
