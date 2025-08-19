package com.zidio.jobportal.service;

import com.zidio.jobportal.models.Application;
import com.zidio.jobportal.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }

    public Application applyToJob(Application application) {
        return applicationRepository.save(application);
    }

    public List<Application> getApplicationsByUserId(int userId) {
        return applicationRepository.findAll()
                .stream()
                .filter(app -> app.getUser().getId() == userId)
                .toList();
    }

    public List<Application> getApplicationsByJobId(int jobId) {
        return applicationRepository.findAll()
                .stream()
                .filter(app -> app.getJob().getId() == jobId)
                .toList();
    }
}
