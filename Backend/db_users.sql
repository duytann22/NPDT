-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 16, 2026 at 10:27 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hotensv_mssv`
--

-- --------------------------------------------------------

--
-- Table structure for table `db_users`
--

CREATE TABLE `db_users` (
  `user_id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `fullname` varchar(100) NOT NULL,
  `pass` varchar(255) NOT NULL,
  `status` tinyint(1) DEFAULT 1,
  `trash` tinyint(1) DEFAULT 0,
  `email` varchar(100) NOT NULL,
  `user_type` enum('user','admin') DEFAULT 'user',
  `admin_level` tinyint(4) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `avatar` varchar(200) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `db_users`
--

INSERT INTO `db_users` (`user_id`, `username`, `fullname`, `pass`, `status`, `trash`, `email`, `user_type`, `admin_level`, `created_at`, `updated_at`, `avatar`) VALUES
(1, 'hoa', 'ctmai', '$2y$10$rkOnncE00g4CvXunjg8aXuCBf.0wyMiL9yRoXBE2baaRwsDvArjlS', 1, 0, 'doudou366@gmail.com', 'admin', NULL, '2024-09-07 05:47:42', '2026-03-09 10:44:07', ''),
(2, 'trung', 'nguyen van trung', '$2y$10$83iIuq/7.7GMwIo/G04qaOSiJ7k2BAwKKTcq7KFXukOF6He9a308W', 1, 0, 'titosbi@yahoo.com', 'admin', NULL, '2024-09-07 07:31:12', '2024-09-07 08:21:46', ''),
(3, 'abc', 'abc', '$2y$10$l.Hn40bpYIp5SbMFPt/d0O1CBRaF2JaU31m4F9MDTZsEbAi3ThZou', 1, 0, 'titosbi@1yahoo.com', 'user', NULL, '2024-09-07 07:40:26', '2024-09-07 07:40:26', ''),
(4, 'mai1', 'mai1', '$2y$10$o5.r725h8pClPki59aflKOPPvBlbikdlICiJFXJWZ5eOccWps3Gfm', 1, 0, 'chuthimai@hitu.edu.vn', 'admin', NULL, '2024-09-12 00:24:42', '2025-10-12 10:04:12', ''),
(5, 'maihoaxuan', 'mai hoa xuan', '$2y$10$tpkmYOidW/wH.S6M.mDaDu4.enrRQ2MBCrYewXCic9R4Wp0zYywz2', 1, 0, 'maihoaxuan@yahoo.com', 'user', NULL, '2024-12-31 15:28:13', '2024-12-31 15:28:13', NULL),
(6, 'thuxem', 'mai bong an tet', '$2y$10$LfcxZ1ZxMyVJDmvFitg1nODzvhUw1gASPzr14maAErY2clyy6PKcK', 1, 0, 'thuxem10000@yahoo.com', 'user', NULL, '2024-12-31 15:40:55', '2025-01-01 02:47:44', 'file_67750bbed06c62.02457487.png'),
(7, 'thuxem1', 'thu xem', '$2y$10$CiU2emR0vs0dhod.DhmYIuPSku.pSloATEDmgyf5YoUwBrTd9XHWG', 1, 0, 'thuxem1@yahoo.com', 'user', NULL, '2024-12-31 15:42:02', '2024-12-31 15:42:02', NULL),
(8, 'mai', 'mai hoa', '$2y$10$AvNfYgw9HYlgwtZZ9UcuROW2DAJj0S41n/mrxsY29zpixPRYp./j6', 1, 0, 'abc@yahoo.com', 'user', NULL, '2025-10-12 02:36:06', '2025-10-12 02:36:06', NULL),
(9, 'mai1122', 'mai hoa minh', '$2y$10$zjkjS4fLD7HCpLGOpRQZYuspTyw4BQAFG7lw3ssVxy01poN6x8YVy', 1, 0, 'abc1@yahoo.com', 'admin', NULL, '2025-10-12 02:37:50', '2025-10-12 10:03:28', NULL),
(10, 'mai123', 'Mai Nguyen moi', '$2b$10$ngE.fu3NqR1yFdHob5kzGOwIhw4zqIDcwiiKfIzOHTizm1uOf1MRy', 1, 0, 'mai@gmail.com', 'admin', NULL, '2026-03-06 13:03:42', '2026-03-10 02:09:54', 'avatar.jpg'),
(11, 'mai12345', 'Mai Nguyen 1', '$2b$10$aoCbymXeoYEltUL7hhJUUu0NBt6ccsobKJ1TOV5tCrgPRdSjQxcTy', 1, 0, 'mai1@gmail.com', 'user', NULL, '2026-03-06 13:11:23', '2026-03-06 13:11:23', 'avatar.jpg'),
(12, 'mai123457', 'Mai Nguyen 17', '$2b$10$rDObpPjjSZxd4fgrZsIyneW1KrlelbisH34wsWKcDL/Vcltrh6GVa', 1, 0, 'mai17@gmail.com', 'user', NULL, '2026-03-06 13:40:41', '2026-03-06 13:40:41', 'avatar.jpg'),
(13, 'mai123456789', 'Mai Nguyen4567', '$2b$10$1oc1V3lj7Km6AGGh0lHqO.2HB8.b3Mpju50lDp9MX9fxWUTY4XOXK', 1, 0, 'mai456789@gmail.com', 'user', NULL, '2026-03-09 10:41:14', '2026-03-09 10:41:14', 'avatar.jpg'),
(14, 'mai123ooo', 'Mai Nguyen', '$2b$10$rIcY7.QLKBCOKidnJ.U/E.i1vrOwDfejl0SzgNr5CeGu.7y82yxi.', 1, 0, 'mai333333@gmail.com', 'user', NULL, '2026-03-10 02:27:12', '2026-03-10 02:27:12', 'avatar.jpg'),
(15, 'mai1234', 'Mai Nguyen 2', '$2b$10$e4mjp18SdSqJv2fQoiw2TOCuYAxTlsoqUVDsdPhZU.0JDJ3zwlyUe', 1, 0, 'mai22@gmail.com', 'user', NULL, '2026-03-16 07:17:01', '2026-03-16 07:17:01', 'avatar.jpg'),
(16, 'tan12345', 'Tan Nguyen 4', '$2b$10$xJXle4/GjvI9KEyqyfsCleXSvTzLWtEKGXL0iyoE1tnWSneR2rPLS', 1, 0, '', 'admin', NULL, '2026-03-16 07:36:13', '2026-03-16 09:16:05', 'avatar_new1.jpg');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `db_users`
--
ALTER TABLE `db_users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `db_users`
--
ALTER TABLE `db_users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
