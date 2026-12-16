# Automated Poultry Pen Temperature Control
---
## Project Website Monitoring System

The website that watches the pen. It was rebuilt in December 2026; the sensors, the control logic
and the records the pen left behind are the same ones.

### Dashboard

The day of the cycle, what the fan, the motor and the bulb are doing, the thermal camera's view of
the pen, the temperature and humidity against the target for that day, and the average body
temperature read off the chicks.

![Dashboard](docs/screenshots/overview.jpg)

### Charts

Today's readings from both sensors against the target band for the day.

![Today's charts](docs/screenshots/live-charts.jpg)

Any earlier day of the cycle.

![An earlier day](docs/screenshots/day-selected.jpg)

Every day's temperature side by side, and the same for humidity.

![Temperature charts](docs/screenshots/day-charts.jpg)

![Humidity charts](docs/screenshots/humidity-charts.jpg)

### Images captured

The ninety-three frames the thermal camera saved while the pen was running, each with its day and
time. Cloud Storage for Firebase no longer serves this project's stored files on its no-cost plan,
so eighty-three of them have no picture left; the other ten were recovered from this project's own
documentation and are shown at the size that survived. The page says so rather than hiding it.

![Images captured](docs/screenshots/images.jpg)

---

> COMPONENTS:
  * RASPBERRY PI 3 MOBEL B V1.2
  * DHT11 TEMP SENSOR
  * 28BYJ-48 STEPPER MOTOR
  * ULN2003 DRIVER BOARD
  * MLX90640BAA INFRARED CAMERA

---

## HARDWARE CONFIGURATION:

> MLX90640 PINS TO RASPBERRY PI

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND         |
| 5V          | VIN         |
| 2            | SDA         |
| 3            | SCL         |

> DHT11 PINS TO RASPBERRY PI

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND         |
| 5V           | VIN         |
| 4            | GPIO 4      |


> STEPPER MOTOR [A] PINS TO RASPBERRY PI

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND         |
| 5V           | VIN         |
| 17           | IN1         |
| 18           | IN2         |
| 27           | IN3         |
| 22           | IN4         |

> STEPPER MOTOR [B] PINS TO RASPBERRY PI

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND         |
| 5V           | VIN         |
| 12           | IN1         |
| 13           | IN2         |
| 6            | IN3         |
| 5            | IN4         |

> 2 CHANNEL RELAY TO RASPBERRY PI

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| 23           | GPI0 23     |
| 24           | GPIO 24     |




## RASPBERRY PI 3 MODEL B V1.2 PINS

![329800870_769578984791846_5458783927692876063_n](https://user-images.githubusercontent.com/120079195/233627070-a2ad264f-b04e-40ef-8d2b-aadf2713a473.jpg)










	

		
		
		
		
 		
		
		  

---

## The original 2023 website

Kept because these four screenshots, taken while the pen was running, are the last copy of some of
its stored thermal frames. The ten frames the Images Captured page now shows were cut out of them.

![Original dashboard](https://github.com/DarwinCamahalan/automated-poultry-pen/assets/120079195/e26e675d-9b01-49d7-9039-81c56c793a22)
![Original charts](https://github.com/DarwinCamahalan/automated-poultry-pen/assets/120079195/05950554-91b0-4092-96b9-2cd830b1b67c)
![Original images captured](https://github.com/DarwinCamahalan/automated-poultry-pen/assets/120079195/4a981232-a154-4368-bb7a-e1490c4d9386)
![Original dashboard, second view](https://github.com/DarwinCamahalan/automated-poultry-pen/assets/120079195/142caa53-66e3-4f58-8842-b657e4ea47f5)
