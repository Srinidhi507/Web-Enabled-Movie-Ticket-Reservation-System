import java.util.*;

public class Movie {

    static String[] movieNames = {"Leo", "Jawan", "Salaar", "Hi Nanna"};
    static String[] languages = {"Tamil", "Hindi", "Telugu", "Telugu"};
    static double[] ratings = {8.6, 8.4, 8.8, 8.2};

    static int[][] seats = new int[5][5];

    static Queue<String> bookings = new LinkedList<>();
    static Stack<String> history = new Stack<>();

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        int choice;

        do {

            System.out.println("\n--- Movie Ticket Booking System ---");
            System.out.println("1. Show Movies");
            System.out.println("2. Search Movie");
            System.out.println("3. Sort Movies by Rating");
            System.out.println("4. Book Ticket");
            System.out.println("5. Show Bookings");
            System.out.println("6. Undo Last Booking");
            System.out.println("7. Exit");

            System.out.print("Enter choice: ");
            choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {

                case 1:
                    showMovies();
                    break;

                case 2:
                    System.out.print("Enter movie name: ");
                    String name = sc.nextLine();
                    searchMovie(name);
                    break;

                case 3:
                    sortMovies();
                    showMovies();
                    break;

                case 4:
                    bookTicket(sc);
                    break;

                case 5:
                    showBookings();
                    break;

                case 6:
                    undoBooking();
                    break;

                case 7:
                    System.out.println("Thank you!");
                    break;

                default:
                    System.out.println("Invalid choice");

            }

        } while (choice != 7);

        sc.close();
    }

    // Show movies
    static void showMovies() {

        System.out.println("\nAvailable Movies:");

        for (int i = 0; i < movieNames.length; i++) {
            System.out.println(movieNames[i] + " | " + languages[i] + " | Rating: " + ratings[i]);
        }
    }

    // Linear Search
    static void searchMovie(String name) {

        boolean found = false;

        for (int i = 0; i < movieNames.length; i++) {

            if (movieNames[i].equalsIgnoreCase(name)) {

                System.out.println("Movie Found: " + movieNames[i] + " (" + languages[i] + ")");
                found = true;
                break;

            }

        }

        if (!found) {
            System.out.println("Movie not found");
        }

    }

    // Sort movies by rating (Bubble Sort)
    static void sortMovies() {

        for (int i = 0; i < ratings.length - 1; i++) {

            for (int j = 0; j < ratings.length - i - 1; j++) {

                if (ratings[j] < ratings[j + 1]) {

                    double tempRating = ratings[j];
                    ratings[j] = ratings[j + 1];
                    ratings[j + 1] = tempRating;

                    String tempName = movieNames[j];
                    movieNames[j] = movieNames[j + 1];
                    movieNames[j + 1] = tempName;

                    String tempLang = languages[j];
                    languages[j] = languages[j + 1];
                    languages[j + 1] = tempLang;

                }

            }

        }

        System.out.println("Movies sorted by rating.");

    }

    // Book ticket
    static void bookTicket(Scanner sc) {

        System.out.print("Enter movie name: ");
        String movie = sc.nextLine();

        System.out.print("Enter seat row (0-4): ");
        int r = sc.nextInt();

        System.out.print("Enter seat column (0-4): ");
        int c = sc.nextInt();
        sc.nextLine();

        if (seats[r][c] == 1) {

            System.out.println("Seat already booked!");
            return;

        }

        seats[r][c] = 1;

        String booking = movie + " Seat:R" + r + "C" + c;

        bookings.add(booking);
        history.push(booking);

        System.out.println("Ticket booked successfully!");

    }

    // Show bookings
    static void showBookings() {

        if (bookings.isEmpty()) {

            System.out.println("No bookings yet.");
            return;

        }

        System.out.println("\nBooking List:");

        for (String b : bookings) {

            System.out.println(b);

        }

    }

    // Undo booking
    static void undoBooking() {

        if (history.isEmpty()) {

            System.out.println("No booking to undo.");
            return;

        }

        String last = history.pop();
        bookings.remove(last);

        System.out.println("Last booking cancelled: " + last);

    }

}
