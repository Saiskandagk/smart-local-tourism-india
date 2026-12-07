package com.tourism.web;
import com.tourism.model.Place;
import com.tourism.repo.PlaceRepo;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
@RestController @RequestMapping("/api") @CrossOrigin(origins="http://localhost:5173")
public class PlaceController {
  private final PlaceRepo repo; private final JdbcTemplate jdbc;
  public PlaceController(PlaceRepo r,JdbcTemplate j){repo=r;jdbc=j;}
  private static String n(String s){return s==null||s.isBlank()?null:s.trim();}
  @GetMapping("/places") public List<Place> list(@RequestParam(required=false) String q,@RequestParam(required=false) String category,
      @RequestParam(required=false) String region,@RequestParam(required=false) String area){
    return repo.search(n(q),n(category),n(region),n(area));
  }
  @GetMapping("/places/{id}") public ResponseEntity<Place> get(@PathVariable Long id){
    return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
  }
  /** States and union territories for the filter dropdown. */
  @GetMapping("/areas") public List<Map<String,Object>> areas(){
    return jdbc.queryForList("select name,'STATE' as type from states union all select name,'UT' from union_territories order by name");
  }
}
