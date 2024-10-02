## ElectricityConsumptionCalculatorRepository Documentation

This documentation details the `ElectricityConsumptionCalculatorRepository` class, responsible for reading data from CSV files and populating data models. This class plays a crucial role in the overall application's functionality by providing access to information regarding vehicles, charging stations, entry/exit points, and trip details.

### Class Overview

The `ElectricityConsumptionCalculatorRepository` class provides methods for reading data from CSV files and storing it in various data structures. It uses the following models to represent the data:

- **`Vehicle`**: Represents a vehicle with its type, capacity for full charge, and mileage.
- **`TimeToChargeVehicle`**: Represents the time required to charge a particular vehicle at a specific charging station.
- **`TripDetails`**:  Represents details of a trip, including vehicle type, starting battery percentage, entry point, and exit point.
- **`ChargingStation`**: Represents a charging station with its name and distance from the starting point.

### Class Methods

#### 1. `readVehiclesFromCsv(Path filePath)`

This method reads vehicle data from a CSV file and returns a `Map<String, Vehicle>`. The map uses the vehicle type as the key and the `Vehicle` object as the value.

**Parameters:**

- `filePath`: The path to the CSV file containing vehicle information.

**Returns:**

- `Map<String, Vehicle>`: A map containing vehicle data, where the key is the vehicle type and the value is a `Vehicle` object.

**Example:**

```java
Path filePath = Path.of("path/to/vehicles.csv"); // Replace with your actual file path
ElectricityConsumptionCalculatorRepository repository = new ElectricityConsumptionCalculatorRepository();
Map<String, Vehicle> vehicles = repository.readVehiclesFromCsv(filePath);
```

**CSV File Format (vehicles.csv):**

```
vehicle_type,units_for_full_charge,mileage
Car,50,100
Truck,100,50
```

#### 2. `readEntryExitPointsFromCsv(Path filePath)`

This method reads entry and exit point data from a CSV file and returns a `Map<String, Integer>`. The map uses the point name as the key and the distance from the starting point as the value.

**Parameters:**

- `filePath`: The path to the CSV file containing entry/exit point information.

**Returns:**

- `Map<String, Integer>`: A map containing entry/exit point data, where the key is the point name and the value is the distance from the starting point.

**Example:**

```java
Path filePath = Path.of("path/to/entry_exit_points.csv"); // Replace with your actual file path
ElectricityConsumptionCalculatorRepository repository = new ElectricityConsumptionCalculatorRepository();
Map<String, Integer> entryExitPoints = repository.readEntryExitPointsFromCsv(filePath);
```

**CSV File Format (entry_exit_points.csv):**

```
point_name,distance_from_start
EntryPointA,0
ExitPointB,100
```

#### 3. `readTimeToChargeInfoFromCsv(Path filePath)`

This method reads time to charge data from a CSV file and returns a `Map<String, TimeToChargeVehicle>`. The map uses the vehicle type as the key and a `TimeToChargeVehicle` object as the value. The `TimeToChargeVehicle` object contains a map associating charging stations with the time required to charge a specific vehicle at that station.

**Parameters:**

- `filePath`: The path to the CSV file containing time to charge information.

**Returns:**

- `Map<String, TimeToChargeVehicle>`: A map containing time to charge data, where the key is the vehicle type and the value is a `TimeToChargeVehicle` object.

**Example:**

```java
Path filePath = Path.of("path/to/time_to_charge_info.csv"); // Replace with your actual file path
ElectricityConsumptionCalculatorRepository repository = new ElectricityConsumptionCalculatorRepository();
Map<String, TimeToChargeVehicle> timeToChargeInfo = repository.readTimeToChargeInfoFromCsv(filePath);
```

**CSV File Format (time_to_charge_info.csv):**

```
vehicle_type,charging_station,time_to_charge
Car,ChargingStation1,30
Truck,ChargingStation1,60
Car,ChargingStation2,45
Truck,ChargingStation2,90
```

#### 4. `readTripDetailsFromCsv(Path filePath)`

This method reads trip details from a CSV file and returns a `List<TripDetails>`. Each `TripDetails` object contains information about a single trip.

**Parameters:**

- `filePath`: The path to the CSV file containing trip details.

**Returns:**

- `List<TripDetails>`: A list containing trip details.

**Example:**

```java
Path filePath = Path.of("path/to/trip_details.csv"); // Replace with your actual file path
ElectricityConsumptionCalculatorRepository repository = new ElectricityConsumptionCalculatorRepository();
List<TripDetails> tripDetails = repository.readTripDetailsFromCsv(filePath);
```

**CSV File Format (trip_details.csv):**

```
id,vehicle_type,remaining_battery_percentage,entry_point,exit_point
1,Car,80,EntryPointA,ExitPointB
2,Truck,50,EntryPointA,ExitPointC
```

#### 5. `readChargingStationInfoCsv(Path filePath)`

This method reads charging station information from a CSV file and returns a `List<ChargingStation>`. Each `ChargingStation` object represents a charging station with its name and distance from the starting point.

**Parameters:**

- `filePath`: The path to the CSV file containing charging station information.

**Returns:**

- `List<ChargingStation>`: A list containing charging station information.

**Example:**

```java
Path filePath = Path.of("path/to/charging_station_info.csv"); // Replace with your actual file path
ElectricityConsumptionCalculatorRepository repository = new ElectricityConsumptionCalculatorRepository();
List<ChargingStation> chargingStations = repository.readChargingStationInfoCsv(filePath);
```

**CSV File Format (charging_station_info.csv):**

```
charging_station_name,distance_from_start
ChargingStation1,20
ChargingStation2,50
```

### Conclusion

The `ElectricityConsumptionCalculatorRepository` class provides a crucial link between CSV data and the application's data models. By reading data from various CSV files, this class provides the necessary information to perform calculations and analyze trip data. The documentation provides a clear understanding of the class's methods, their parameters, return types, and examples, enabling developers to easily integrate and utilize the class within their applications.

