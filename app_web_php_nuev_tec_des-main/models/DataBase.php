<?php
    class DataBase{
        #  Conexión Local
        public static function connection(){
            $hostname = "localhost";
            $port = "3306";
            $database = "db_inventory";
            $username = "root";
            $password = "";
			$pdo = new PDO("mysql:host=$hostname;port=$port;dbname=$database;charset=utf8",$username,$password);
			$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
			return $pdo;
		}

		# Conexión Azure
        // public static function connection(){            
        //     $hostname = ".database.azure.com";
        //     $port = "3307";
        //     $database = "db_inventory";
        //     $username = "";
        //     $password = "";
        //     $options = array(
        //         PDO::MYSQL_ATTR_SSL_CA => 'assets/DigiCertGlobalRootG2.crt.pem'
        //     );
		// 	 $pdo = new PDO("mysql:host=$hostname;port=$port;dbname=$database;charset=utf8",$username,$password,$options);
		// 	 $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
		// 	 return $pdo;
		// }
		
	}
?>
