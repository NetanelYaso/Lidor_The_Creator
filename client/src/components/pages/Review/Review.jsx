// import "./Review";
// import { FcFlashOn } from "react-icons/fc";
// import { IoLogoNodejs, IoLogoReact, IoChevronDown } from "react-icons/io5";
// import { Box, Icon, SimpleGrid } from "@chakra-ui/react";
// import {
//   Flex,
//   Heading,
//   Image,
//   Stack,
//   Text,
//   useBreakpointValue,
// } from "@chakra-ui/react";
// import Aos from "aos";
// import "aos/dist/aos.css";
// import { useEffect } from "react";

// const Feature = ({ title, text, icon, image }) => {
//   return (
//     <Stack data-aos="fade-right">
//       <Flex
//         w={16}
//         h={16}
//         align={"center"}
//         justify={"center"}
//         color={"black"}
//         rounded={"full"}
//         bg={"gray.100"}
//         mb={1}
//       >
//         {icon}
//       </Flex>
//       <Text fontWeight={600}>{title}</Text>
//       <Text color={"gray.600"}>{text}</Text>
//     </Stack>
//   );
// };

// export default function Review() {
//   useEffect(() => {
//     Aos.init({ duration: 2000 });
//   }, []);
//   return (
//     <>
//       <Heading className="d-flex justify-content-center">My Tools</Heading>
//       {/* <Stack> */}
//       <Box p={4}>
//         <SimpleGrid
//           className="container"
//            columns={{ base: 1, sm: 2, md: 3 }}
//     spacing={3}
//     alignItems="center"
        
//           // spacing={5}
//         >
//           {/* <Feature
//             icon={<Icon as={IoLogoReact} w={10} h={10} />}
//             title={"Frontend"}
//             text={
//               "HTML & CSS, JavaScript, Typescript, React, Redux, Bootstrap, MUI, Chakra UI"
//             }
//           />
//           <Feature
//             icon={<Icon as={IoLogoNodejs} w={10} h={10} />}
//             title={"Backend"}
//             text={"NodeJS, Express, API using"}
            
//           />
//           <Feature
//             icon={<Icon as={IoChevronDown} w={10} h={10} />}
//             title={"Data Base"}
//             text={"MongoDB, Firebase"}
//           />
//           <Feature
//             image={<Image as={FcFlashOn} w={10} h={10} />}
//             title={"asura"}
//             // text={

//             // }
//           /> */}
//           <Image
//             data-aos="fade-up"
//             alt={"Login Image"}
//             fit={"cover"}
//             objectFit={"cover"}
//             w={"30%"}
//             h={"100%"}
//             src={"images/asura.png"}
//           />
//           <Image
//             data-aos="fade-up"
//             alt={"Login Image"}
//             fit={"cover"}
//             objectFit={"cover"}
//             w={"30%"}
//             h={"100%"}
//             src={"images/higgsfield.png"}
//             // rounded={"full"}
//           />
//           <Image
//             data-aos="fade-up"
//             alt={"Login Image"}
//             fit={"cover"}
//             objectFit={"cover"}
//             w={"30%"}
//             h={"100%"}
//             src={"images/ChatGPT-Logo.png"}
//             // rounded={"full"}
//           />
//           {/* <Feature
//               icon={<Icon as={FcCheckmark} w={10} h={10} />}
//               title={'Data Base'}
//               text={
//                 <Icon as={FcCheckmark} w={10} h={10} />
//               }
//             /> */}
//         </SimpleGrid>
//       </Box>
//       {/* </Stack> */}
//     </>
//   );
// }
