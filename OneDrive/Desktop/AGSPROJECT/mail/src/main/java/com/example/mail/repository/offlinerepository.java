package com.example.mail.repository;

import java.util.List;
import com.example.mail.Model.offline;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;

public interface offlinerepository extends JpaRepository<offline, Integer> {

    @Query("""
    SELECT o FROM offline o
    WHERE LOWER(REPLACE(o.courseName,' ','')) =
          LOWER(REPLACE(:name,' ','')) 
    """)
    List<offline> findLoose(@Param("name") String name);

	List<offline> findByCourseNameIgnoreCase(String trim);
}
