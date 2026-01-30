+----------------+
|     Robot      |
+----------------+
| id : int       |
| naam : string  |
| eigenaar : str |
| wapen : string |
| voortbeweging:str|
+----------------+
         |
         | 1..*   
         |
+----------------+
| WedstrijdRobot |
+----------------+
| id : int       |
| WedstrijdId:int|
| RobotId:int    |
| score:int      |
| knockOut:bool |
+----------------+
         |
         | *..1
         |
+----------------+
|   Wedstrijd    |
+----------------+
| id : int       |
| datumtijd:datetime |
+----------------+
