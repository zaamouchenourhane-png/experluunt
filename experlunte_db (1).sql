-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 15, 2026 at 01:04 PM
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
-- Database: `experlunte_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `id` int(10) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `wilaya` varchar(100) NOT NULL,
  `field` varchar(150) NOT NULL,
  `event_date` date NOT NULL,
  `description` text NOT NULL,
  `contact` varchar(150) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `events`
--

INSERT INTO `events` (`id`, `title`, `wilaya`, `field`, `event_date`, `description`, `contact`, `image`, `created_at`) VALUES
(1, 'معرض الابتكار والتكنولوجيا', 'لجزائر العاصمة', 'الإعلام الآلي والتكنولوجيا', '2027-02-10', 'معرض للتعريف بأحدث المشاريع التقنية والبرمجيات وتطبيقات الذكاء الاصطناعي، مع مشاركة الطلبة والمطورين والمهتمين بالتكنولوجيا، وتنظيم ورشات تطبيقية وتبادل الخبرات.', 'mmayma523@gmail.com', 'uploads/35309c5e655124fd2e3e1c5432b059ae.png', '2026-12-12 17:36:06');

-- --------------------------------------------------------

--
-- Table structure for table `internships`
--

CREATE TABLE `internships` (
  `id` int(10) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `wilaya` varchar(100) NOT NULL,
  `field` varchar(150) NOT NULL,
  `description` text NOT NULL,
  `contact` varchar(150) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `opportunities`
--

CREATE TABLE `opportunities` (
  `id` int(10) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `wilaya` varchar(100) NOT NULL,
  `field` varchar(150) NOT NULL,
  `description` text NOT NULL,
  `contact` varchar(150) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `opportunities`
--

INSERT INTO `opportunities` (`id`, `title`, `wilaya`, `field`, `description`, `contact`, `image`, `created_at`) VALUES
(1, 'مساعدة الأطفال في الدراسة', 'قسنطينة', 'التعليم', 'نبحث عن متطوعين لمساعدة الأطفال في دروس الدعم والمراجعة في مواد اللغة العربية والرياضيات. لا يشترط وجود خبرة سابقة', 'oumaima@gmail.com', 'uploads/06b8cb54e68a6ae3972a034b3f0d4672.png', '2026-12-12 17:26:53'),
(2, 'نبحث عن متطوع في التصميم', 'الجزائر العاصمة', 'التصميم الغرافيكي', 'نبحث عن شخص لديه اهتمام بالتصميم للمساعدة في إعداد المنشورات والإعلانات الرقمية وتصميم الصور الخاصة بالأنشطة. فرصة لتطوير المهارات باستعمال Canva وPhotoshop وبناء ملف أعمال.', '0790207897', 'uploads/352ba1cccfdcb8060feda94550b15b4a.png', '2026-12-12 17:29:38');

-- --------------------------------------------------------

--
-- Table structure for table `volunteers`
--

CREATE TABLE `volunteers` (
  `id` int(10) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `wilaya` varchar(100) NOT NULL,
  `field` varchar(150) NOT NULL,
  `description` text NOT NULL,
  `contact` varchar(150) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `volunteers`
--

INSERT INTO `volunteers` (`id`, `title`, `wilaya`, `field`, `description`, `contact`, `image`, `created_at`) VALUES
(1, 'مطور ويب مستعد للتطوع', 'سطيف', 'البرمجة وتطوير المواقع', 'مطور مبتدئ أمتلك معرفة بـ HTML وCSS وJavaScript، أبحث عن مشاريع تطوعية للمساعدة في إنشاء وتطوير مواقع إلكترونية واكتساب خبرة في العمل ضمن فريق.', '0520233665', 'uploads/f74dcedd3b910d4acba90ff2b48d68a3.png', '2026-12-12 17:33:35');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `internships`
--
ALTER TABLE `internships`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `opportunities`
--
ALTER TABLE `opportunities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `volunteers`
--
ALTER TABLE `volunteers`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `events`
--
ALTER TABLE `events`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `internships`
--
ALTER TABLE `internships`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `opportunities`
--
ALTER TABLE `opportunities`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `volunteers`
--
ALTER TABLE `volunteers`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
