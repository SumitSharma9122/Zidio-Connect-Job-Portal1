package com.zidio.jobportal.service;

import com.zidio.jobportal.models.Job;
import com.zidio.jobportal.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public Job postJob(Job job) {
        return jobRepository.save(job);
    }

    public Job getJobById(int id) {
        return jobRepository.findById(id).orElse(null);
    }

    public void deleteJob(int id) {
        jobRepository.deleteById(id);
    }
}
