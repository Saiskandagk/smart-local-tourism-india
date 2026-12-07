package com.tourism.model;
import jakarta.persistence.*;
import org.hibernate.annotations.Formula;
import java.math.BigDecimal;
import java.time.LocalTime;
@Entity @Table(name="tourist_places")
public class Place {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  private String name, region, category, description;
  @Column(name="image_url") private String imageUrl;
  private BigDecimal latitude, longitude;
  @Column(name="adult_fee") private BigDecimal adultFee;
  @Column(name="child_fee") private BigDecimal childFee;
  @Column(name="foreign_fee") private BigDecimal foreignFee;
  @Column(name="opening_time") private LocalTime openingTime;
  @Column(name="closing_time") private LocalTime closingTime;
  @Column(name="weekly_holiday") private String weeklyHoliday;
  @Column(name="special_info") private String specialInfo;
  @Column(name="is_sample") private Boolean sample;
  @Column(name="state_id") private Integer stateId;
  @Column(name="ut_id") private Integer utId;
  @Formula("coalesce((select s.name from states s where s.id = state_id),(select u.name from union_territories u where u.id = ut_id))")
  private String areaName;
  public Long getId(){return id;} public void setId(Long v){id=v;}
  public String getName(){return name;} public void setName(String v){name=v;}
  public String getRegion(){return region;} public void setRegion(String v){region=v;}
  public String getCategory(){return category;} public void setCategory(String v){category=v;}
  public String getDescription(){return description;} public void setDescription(String v){description=v;}
  public String getImageUrl(){return imageUrl;} public void setImageUrl(String v){imageUrl=v;}
  public BigDecimal getLatitude(){return latitude;} public void setLatitude(BigDecimal v){latitude=v;}
  public BigDecimal getLongitude(){return longitude;} public void setLongitude(BigDecimal v){longitude=v;}
  public BigDecimal getAdultFee(){return adultFee;} public void setAdultFee(BigDecimal v){adultFee=v;}
  public BigDecimal getChildFee(){return childFee;} public void setChildFee(BigDecimal v){childFee=v;}
  public BigDecimal getForeignFee(){return foreignFee;} public void setForeignFee(BigDecimal v){foreignFee=v;}
  public LocalTime getOpeningTime(){return openingTime;} public void setOpeningTime(LocalTime v){openingTime=v;}
  public LocalTime getClosingTime(){return closingTime;} public void setClosingTime(LocalTime v){closingTime=v;}
  public String getWeeklyHoliday(){return weeklyHoliday;} public void setWeeklyHoliday(String v){weeklyHoliday=v;}
  public String getSpecialInfo(){return specialInfo;} public void setSpecialInfo(String v){specialInfo=v;}
  public Boolean getSample(){return sample;} public void setSample(Boolean v){sample=v;}
  public Integer getStateId(){return stateId;} public void setStateId(Integer v){stateId=v;}
  public Integer getUtId(){return utId;} public void setUtId(Integer v){utId=v;}
  public String getAreaName(){return areaName;}
}
