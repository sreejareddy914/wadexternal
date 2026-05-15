import java.sql.*;
import java.util.Scanner;

public class CustomerCRUD {

    static final String URL = "jdbc:mysql://localhost:3306/college_db";
    static final String USER = "root";
    static final String PASS = "Sreeja@2006";

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        try {
            // Load Driver (IMPORTANT)
            Class.forName("com.mysql.cj.jdbc.Driver");

            Connection con = DriverManager.getConnection(URL, USER, PASS);
            System.out.println("Connected to MySQL");

            // Create table if not exists
            Statement stmtCreate = con.createStatement();
            stmtCreate.executeUpdate(
                "CREATE TABLE IF NOT EXISTS customer (" +
                "customer_id INT PRIMARY KEY, " +
                "customer_name VARCHAR(50), " +
                "email VARCHAR(100), " +
                "city VARCHAR(50))"
            );

            System.out.println("Customer table ready!");

            int choice;

            do {
                System.out.println("\n--- CUSTOMER CRUD MENU ---");
                System.out.println("1. Insert");
                System.out.println("2. Update");
                System.out.println("3. Delete");
                System.out.println("4. Select");
                System.out.println("5. Exit");
                System.out.print("Enter choice: ");

                choice = sc.nextInt();

                switch (choice) {

                    // INSERT
                    case 1:
                        System.out.print("Customer ID: ");
                        int id = sc.nextInt();
                        sc.nextLine();

                        System.out.print("Customer Name: ");
                        String name = sc.nextLine();

                        System.out.print("Email: ");
                        String email = sc.nextLine();

                        System.out.print("City: ");
                        String city = sc.nextLine();

                        PreparedStatement ps1 = con.prepareStatement(
                            "INSERT INTO customer (customer_id, customer_name, email, city) VALUES (?, ?, ?, ?)"
                        );

                        ps1.setInt(1, id);
                        ps1.setString(2, name);
                        ps1.setString(3, email);
                        ps1.setString(4, city);

                        ps1.executeUpdate();
                        System.out.println("Customer Inserted");
                        break;

                    // UPDATE
                    case 2:
                        System.out.print("Customer ID to Update: ");
                        int uid = sc.nextInt();
                        sc.nextLine();

                        System.out.print("New City: ");
                        String newCity = sc.nextLine();

                        PreparedStatement ps2 = con.prepareStatement(
                            "UPDATE customer SET city=? WHERE customer_id=?"
                        );

                        ps2.setString(1, newCity);
                        ps2.setInt(2, uid);

                        int updated = ps2.executeUpdate();

                        if (updated > 0)
                            System.out.println("Customer Updated");
                        else
                            System.out.println("Customer Not Found");
                        break;

                    // DELETE
                    case 3:
                        System.out.print("Customer ID to Delete: ");
                        int did = sc.nextInt();

                        PreparedStatement ps3 = con.prepareStatement(
                            "DELETE FROM customer WHERE customer_id=?"
                        );

                        ps3.setInt(1, did);

                        int deleted = ps3.executeUpdate();

                        if (deleted > 0)
                            System.out.println("Customer Deleted");
                        else
                            System.out.println("Customer Not Found");
                        break;

                    // SELECT
                    case 4:
                        Statement stmt = con.createStatement();
                        ResultSet rs = stmt.executeQuery("SELECT * FROM customer");

                        System.out.println("\n--- Customer Records ---");

                        while (rs.next()) {
                            System.out.println(
                                rs.getInt("customer_id") + " | " +
                                rs.getString("customer_name") + " | " +
                                rs.getString("email") + " | " +
                                rs.getString("city")
                            );
                        }

                        rs.close();
                        break;

                    case 5:
                        System.out.println("Exiting...");
                        break;

                    default:
                        System.out.println("Invalid Choice");
                }

            } while (choice != 5);

            con.close();
            sc.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}