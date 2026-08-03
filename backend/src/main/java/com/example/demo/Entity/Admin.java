package com.example.demo.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Admin {
	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
        Integer adminid;
	    String name;
	    String email;
	    String password;
		public Admin() {
			super();
		}
		public Admin(Integer adminid, String name, String email, String password) {
			super();
			this.adminid = adminid;
			this.name = name;
			this.email = email;
			this.password = password;
		}
		public Integer getAdminid() {
			return adminid;
		}
		public void setAdminid(Integer adminid) {
			this.adminid = adminid;
		}
		public String getName() {
			return name;
		}
		public void setName(String name) {
			this.name = name;
		}
		public String getEmail() {
			return email;
		}
		public void setEmail(String email) {
			this.email = email;
		}
		public String getPassword() {
			return password;
		}
		public void setPassword(String password) {
			this.password = password;
		}
	    
}
