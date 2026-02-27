import React, {  useEffect } from 'react'
import { Container, VStack, Text, SimpleGrid } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store/product';
import ProductCard from "../components/productCard";


const HomePage = () => {
  const {fetchProducts, products} = useProductStore();
  useEffect(() => {
    // Fetch products when the component mounts
    fetchProducts();
  }, [fetchProducts]);

  console.log("products:", products);

  return (
    <Container maxW='container.xl' py={12}> 
      <VStack spacing={8}>
        <Text
          fontSize={"30px"}
          fontWeight={"bold"}
          bgGradient={"linear(to-l, cyan.400, blue.500)"}
          bgClip={"text"}
          textAlign={"center"}
        >
          Current Products 
        </Text>
        {/* Add your product listing component here */}

        <SimpleGrid columns={{ base: 2, md: 2, lg: 5 }} spacing={10} w={"full"}>
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
))}

        </SimpleGrid>


          {products.length === 0 && (        
            <Text fontSize={'xl'} fontWeight={"bold"} textAlign={"center"} color='gray.500'>
            Coming Soon!! {" "}
            <Link to={"/create"}>
              <Text as={"span"} color={"blue.500"} fontWeight={"bold"} _hover={{ textDecoration: "underline" }}>
                Create a Product ya Dija
              </Text>
            </Link>
          </Text>
          )}
         {/* Add your coming soon product listing component here */}
          bgGradient={"linear(to-l, cyan.400, blue.500)"}
      </VStack>
    </Container>
  )
}

export default HomePage