import "./About.css";
import { FcFlashOn, FcReadingEbook } from "react-icons/fc";
import {
  IoLogoNodejs,
  IoDiamondOutline,
  IoChevronDown,
  IoCaretDownSharp,
  IoDiamondSharp,
} from "react-icons/io5";
import {
  Box,
  Icon,
  SimpleGrid,
  Flex,
  Heading,
  Image,
  Stack,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";

import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Feature = ({ title, text, icon }) => {
  return (
    <Stack data-aos="fade-right">
      <Flex
        w={16}
        h={16}
        align={"center"}
        justify={"center"}
        color={"black"}
        rounded={"full"}
        bg={"gray.100"}
        mb={1}
      >
        {icon}
      </Flex>
      <Text fontWeight={600}>{title}</Text>
      <Text color={"gray.600"}>{text}</Text>
    </Stack>
  );
};

export default function About() {
  useEffect(() => {
    Aos.init({ duration: 800, once: true });
  }, []);
  return (
    <>
      <Stack minH={"100vh"} direction={{ base: "column", md: "row" }}>
        <Flex p={8} flex={1} align={"center"} justify={"center"}>
          <Stack spacing={6} w={"full"} maxW={"lg"}>
            <Heading fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}>
              <Text
                as={"span"}
                position={"relative"}
                _after={{
                  content: "''",
                  width: "full",
                  height: useBreakpointValue({ base: "20%", md: "30%" }),
                  position: "absolute",
                  bottom: 1,
                  left: 0,
                  bg: "green.300",
                  zIndex: -1,
                }}
              >
                קצת עליי
              </Text>
              <br />{" "}
              <Text color={"green.300"} as={"span"}>
                יוצר תוכן ב AI
              </Text>{" "}
            </Heading>
            <Text fontSize={{ base: "md", lg: "lg" }} color={"gray.500"}>
              יוצר סרטים באמצעות AI | סרטונים קולנועיים, קליפים ותוכן ויזואלי
              יצירתי
            </Text>
            <Text fontSize={{ base: "md", lg: "lg" }} color={"gray.500"}>
              תמיד חלמתי ליצור סרטים וסדרות טלוויזיה. אבל אחרי שחברות הפקה דחו
              את הרעיונות שלי ולא התקבלתי ללימודי קולנוע, הבנתי שאני לא חייב
              לחכות שמישהו יפתח עבורי דלת. אני יכול ליצור לעצמי הזדמנויות.
            </Text>
            <Text fontSize={{ base: "md", lg: "lg" }} color={"gray.500"}>
              קודת המפנה הגיעה כשהצטרפתי לקורס אנימציה ב־AI של גיא גוטמן ונחשפתי
              לעולם הבינה המלאכותית. פתאום, הסיפורים, הדמויות והעולמות שעד אז
              התקיימו רק בדמיון שלי, יכלו לקבל חיים ולהפוך למציאות.
            </Text>
            <Text fontSize={{ base: "md", lg: "lg" }} color={"gray.500"}>
              כיום, תחת השם LIDOR_THE_CREATOR, אני יוצר סרטונים קולנועיים,
              קליפים, אנימציות, פרסומות ותוכן ויזואלי באמצעות בינה מלאכותית. כל
              יצירה נובעת מאהבה אמיתית לעולם הקולנוע, לת storytelling חזותי
              וליכולת להפוך רעיונות ודמיון לחוויות ויזואליות יוצאות דופן.
            </Text>
            <Text fontSize={{ base: "md", lg: "lg" }} color={"gray.500"}>
              בואו נהפוך את הרעיון שלכם למציאות. מהרעיון הראשוני ועד לתוצאה
              הסופית — אני מביא לכל פרויקט חשיבה יצירתית, שפה ויזואלית ייחודית
              והתאמה לחזון הלקוח. יש לכם רעיון? בואו ניצור משהו שאי אפשר להתעלם
              ממנו.
            </Text>
          </Stack>
        </Flex>
        <Flex flex={1} justifyContent="center" alignItems="center">
          {/* <Image
            data-aos="fade-up"
            alt={"Login Image"}
            fit={"cover"}
            objectFit={"cover"}
            w={"60%"}
            h={"60%"}
            // src={"images/netanel-11.png"}
            // rounded={"full"}
          /> */}
        </Flex>
      </Stack>

      <Heading className="d-flex justify-content-center">
        כלים שאני עובד איתם
      </Heading>
      {/* <Stack> */}
      <Box p={4}>
        <SimpleGrid
          className="container"
          columns={{ base: 1, md: 5 }}
          spacing={5}
        >
          <Feature
            icon={<Icon as={IoDiamondOutline} w={10} h={10} />}
            title={"ChatGPT"}
          />
          <Feature
            icon={<Icon as={IoDiamondOutline} w={10} h={10} />}
            title={"higgsfild.ai"}
          />
          <Feature
            icon={<Icon as={IoDiamondOutline} w={10} h={10} />}
            title={"ausar.ai"}
          />
          <Feature
            icon={<Icon as={IoDiamondOutline} w={10} h={10} />}
            title={"Midjourney"}
          />
          <Feature
            icon={<Icon as={IoDiamondOutline} w={10} h={10} />}
            title={"CapCut"}
          />
        </SimpleGrid>
      </Box>
      {/* </Stack> */}
    </>
  );
}
