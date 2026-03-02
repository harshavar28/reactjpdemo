import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { ref, get } from "firebase/database";
import { db } from "../firebase";

export default function UserUI({ route }) {
  const { username } = route.params;
  const [routes, setRoutes] = useState([]);
  const [schedules, setSchedules] = useState([]); 
  useEffect(() => {
    const fetchRoutesAndSchedules = async () => {
      try {

        const routesRef = ref(db, "routes");
        const routesSnapshot = await get(routesRef);
        let userRoutes = [];

        if (routesSnapshot.exists()) {
          const allRoutes = routesSnapshot.val();
          
          userRoutes = Object.values(allRoutes).filter(
            (r) => r.assignment?.primaryEmployee === username
          );
          setRoutes(userRoutes);
        }

 
        const schedulesRef = ref(db, "schedules");
        const schedulesSnapshot = await get(schedulesRef);
        let allSchedules = [];

        if (schedulesSnapshot.exists()) {
          allSchedules = schedulesSnapshot.val();
        }

     
        const matchedSchedules = Object.keys(allSchedules)
          .map((routeCode) => {
            const routeSchedules = allSchedules[routeCode];
            return Object.keys(routeSchedules).map((customerName) => {
              const schedule = routeSchedules[customerName];
              return { ...schedule, routeCode, customerName };
            });
          })
          .flat();

        setSchedules(matchedSchedules); 
      } catch (error) {
        console.log(error);
      }
    };

    fetchRoutesAndSchedules();
  }, [username]); 

  if (routes.length === 0) {
    return <Text style={styles.msg}>No routes assigned for {username}</Text>;
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={routes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => {
          const routeSchedules = schedules.filter(
            (schedule) => schedule.routeCode === item.routeCode
          );

          return (
            <View style={styles.routeCard}>
              <Text style={styles.routeTitle}>{item.routeName}</Text>
              <Text>Route Code: {item.routeCode}</Text>
              <Text>Company: {item.company}</Text>
              <Text>Vehicle: {item.vehicle}</Text>
              <Text>Role: {item.assignment.role}</Text>
              <Text>Validity: {item.validFrom} to {item.validTo}</Text>

              {}
              {routeSchedules.length > 0 ? (
                routeSchedules.map((schedule, index) => (
                  <View key={index} style={styles.scheduleCard}>
                    <Text style={styles.scheduleTitle}>Customer Name: {schedule.customerName}</Text>
                    <Text>Scheduled At: {new Date(schedule.scheduledAt).toLocaleString()}</Text>
                  </View>
                ))
              ) : (
                <Text>No schedules for this route</Text>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  routeCard: {
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "black",
  },
  routeTitle: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  msg: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
  },
  scheduleCard: {
    padding: 10,
    marginBottom: 5,
    backgroundColor: "#f1f1f1",
    borderRadius: 5,
  },
  scheduleTitle: {
    fontWeight: "bold",
  },
});