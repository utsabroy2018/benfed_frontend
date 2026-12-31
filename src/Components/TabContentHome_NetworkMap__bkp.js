import React, { useEffect, useState } from "react";
import Map, { Marker, Popup } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Tabs } from "antd";
import { BASE_URL } from "../routes/config";
import axios from "axios";

const MAPBOX_TOKEN = "pk.eyJ1IjoidXRzYWIyMDIwIiwiYSI6ImNtMTdvajcyYTB4cXoya3I0YWp3bmE2aGcifQ.ed_uttIpJVLQhDWfj7cryw"; // Replace with your Mapbox token

const branchLocations = [
  { id: 1, name: "<strong>Branch 1 </strong><br/>Southend Conclave, 3rd Floor, 1582 Rajdanga Main Road, Kolkata - 700 107", coordinates: [88.3629, 22.5744],
    branch_name: "Siliguri",
    addr: "SethSrilalMarket P.O Siliguri, Dist. Darjeeling",
    location: "26.715542,88.423548"
   },
  { id: 2, name: "<strong>Branch 2 </strong><br/>Southend Conclave, 3rd Floor, 1582 Rajdanga Main Road, Kolkata - 700 107", coordinates: [87.1629, 21.3744],
    branch_name: "Kolkata",
    addr: "SethSrilalMarket P.O Siliguri, Dist. Darjeeling",
    location: "26.523945,88.724679"
   }
];

const godownLocations = [
  { id: 1, name: "<strong>Branch 1 </strong><br/>Southend Conclave, 3rd Floor, 1582 Rajdanga Main Road, Kolkata - 700 107", coordinates: [88.3629, 22.5744],
    branch_name: "Siliguri Godown Network",
    addr: "SethSrilalMarket P.O Siliguri, Dist. Darjeeling",
    location: "22.5744, 88.3629, "
   },
  { id: 2, name: "<strong>Branch 2 </strong><br/>Southend Conclave, 3rd Floor, 1582 Rajdanga Main Road, Kolkata - 700 107", coordinates: [87.1629, 21.3744],
    branch_name: "Kolkata Godown Network",
    addr: "SethSrilalMarket P.O Siliguri, Dist. Darjeeling",
    location: "21.3744,87.1629"
   }
];







function TabContentHome_NetworkMap() {
  const [selectedLocation, setSelectedLocation] = useState(null); // For popup handling
  const [activeTab, setActiveTab] = useState("branch"); // Track active tab
  const [loading, setLoading] = useState(true);
  const [branchLocations_, setBranchLocations] = useState([]);
  const [godownLocations_, setGodownLocations] = useState([]);

  const locations_Map = activeTab === "branch" ? branchLocations_ : godownLocations;

  const handleMarkerClick = (location) => {
    setSelectedLocation(location);
  };

  const handleTabChange = (key) => {
    setActiveTab(key);
    setSelectedLocation(null); // Clear selected location when tab changes
  };


  const fetchMapdata = async ()=>{
      

    axios.post(`${BASE_URL}/wapi/getbranchdtl`,
      {
        auth_key:"xxxxx",
      }
      ,
      {
          headers: {
            auth_key: "c299cf0ae55ac8a2e3932b65fe5f08538962c5114d5680db8193eb2d3116",
          },
      }
      
      ).then(res => {
        // console.log('rruuuuuuuuurrrr', res);
        if(res.status == '200'){
          
          if(res.data.suc > 0){
            setBranchLocations(res?.data?.msg);
            setLoading(false)
              // setFolderLocation()
              console.log('rrrryyyyyyyyyyyyyrr', res?.data?.msg);
  
              // pageDataCheck = res.data.status;
          } else {
            setBranchLocations([])
            // pageDataCheck = res.data.status;
          }
    
          }
  
      }) 
  
   }
  
   useEffect(()=>{

    fetchMapdata();

   },[])

  return (
    <div className="wrapper_sm branch_sec">
      <Tabs className='tabContent' defaultActiveKey="branch" onChange={handleTabChange}>
        <Tabs.TabPane tab="Branch Network" key="branch">
          <Map
            initialViewState={{
              longitude: 88.3629,
              latitude: 22.5744,
              zoom: 5,
            }}
            style={{ width: "100%", height: "400px" }}
            mapStyle="mapbox://styles/mapbox/streets-v11"
            mapboxAccessToken={MAPBOX_TOKEN}
          >

          {locations_Map.map((location_item, index) => (
            <Marker
                key={index}
                // longitude={location_item.coordinates[0]}
                // latitude={location_item.coordinates[1]}
                longitude={location_item.location.split(",").map(Number)[1]}
                latitude={location_item.location.split(",").map(Number)[0]}
                // anchor="bottom"
              >
                <div
                  style={{ cursor: "pointer" }}
                  onClick={() => handleMarkerClick(location_item)}
                >
                  <i class="fa fa-map-marker mapIcon_cus" aria-hidden="true"></i>

                </div>

              </Marker>
              
            ))}

            {selectedLocation && (
              <Popup
                // longitude={selectedLocation.coordinates[0]}
                // latitude={selectedLocation.coordinates[1]}
                longitude={selectedLocation.location.split(",").map(Number)[1]}
                latitude={selectedLocation.location.split(",").map(Number)[0]}
                onClose={() => setSelectedLocation(null)}
                closeOnClick={false}
              >
                <div 
                  dangerouslySetInnerHTML={{ __html: '<strong>'+ selectedLocation.branch_name + '</strong>' + '</br>' + selectedLocation.addr}}
                />
              </Popup>
            )}
          </Map>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Godown Network" key="godown">
          <Map
            initialViewState={{
              longitude: 88.3629,
              latitude: 22.5744,
              zoom: 5,
            }}
            style={{ width: "100%", height: "400px" }}
            mapStyle="mapbox://styles/mapbox/streets-v11"
            mapboxAccessToken={MAPBOX_TOKEN}
          >
            {locations_Map.map((location_item, index) => (
              <Marker
                key={index}
                // longitude={location_item.coordinates[0]}
                // latitude={location_item.coordinates[1]}
                longitude={location_item.location.split(",").map(Number)[1]}
                latitude={location_item.location.split(",").map(Number)[0]}
                anchor="bottom"
              >
                <div
                  style={{ cursor: "pointer" }}
                  onClick={() => handleMarkerClick(location_item)}
                >
                
                <i class="fa fa-map-marker mapIcon_cus" aria-hidden="true"></i>

                </div>
              </Marker>
            ))}
            {selectedLocation && (
              <Popup
                // longitude={selectedLocation.coordinates[0]}
                // latitude={selectedLocation.coordinates[1]}
                longitude={selectedLocation.location.split(",").map(Number)[1]}
                latitude={selectedLocation.location.split(",").map(Number)[0]}
                onClose={() => setSelectedLocation(null)}
                closeOnClick={false}
              >
                <div
                  dangerouslySetInnerHTML={{ __html: '<strong>'+ selectedLocation.branch_name + '</strong>' + '</br>' + selectedLocation.addr}}
                />
              </Popup>
            )}
          </Map>
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
}

export default TabContentHome_NetworkMap;
