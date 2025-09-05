package com.klef;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;

@SpringBootApplication
public class BookManagementSpringbootApplication extends SpringBootServletInitializer
{

	public static void main(String[] args) {
		SpringApplication.run(BookManagementSpringbootApplication.class, args);
		System.out.print("I am Running Sucessfully :)");
	}

}
