import "./Projects.css";
import { useEffect } from "react";
import { projectsData } from "../../../services/projectsData";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  Heading,
  Image,
  Stack,
  Text,
  Grid,
  Box,
} from "@chakra-ui/react";
import Aos from "aos";
import "aos/dist/aos.css";

export default function Projects() {
  useEffect(() => {
    Aos.init({ duration: 800, once: true });
  }, []);
  return (
    <>
      <Box id="project" maxW="1200px" mx="auto" px={4} py={6}>
        <Grid
          templateColumns={{
            base: "1fr",
            md: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(3, minmax(0, 1fr))",
          }}
          gap={6}
        >
          {projectsData.map((project) => (
            <Card
              key={project.name}
              maxW="sm"
              w="100%"
              mx="auto"
              overflow="hidden"
              data-aos="fade-up"
            >
              <CardBody>
                <Image
                  src={project.image}
                  alt={project.name}
                  borderRadius="lg"
                  w="100%"
                  h="220px"
                  objectFit="cover"
                />
                <Stack spacing={3} mt={4}>
                  <Heading size="md">{project.name}</Heading>

                  <Text>{project.description}</Text>
                </Stack>
              </CardBody>

              <CardFooter>
                <Button
                  as="a"
                  href={project.sendTo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="solid"
                  colorScheme="green"
                  w="100%"
                >
                  Watch Me
                </Button>
              </CardFooter>
            </Card>
          ))}
        </Grid>
      </Box>
    </>
  );
}
