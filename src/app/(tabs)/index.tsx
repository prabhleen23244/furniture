import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons, AntDesign, Feather } from '@expo/vector-icons';
import type { ViewToken } from 'react-native';

const { width } = Dimensions.get('window');

const bannerImages = [
  {
    id: '1',
    image: 'https://i.pinimg.com/236x/48/e6/35/48e635654becd7e40c6f875f5c308c4d.jpg',
    text: 'Modern Furniture for Every Home',
  },
  {
    id: '2',
    image: 'https://i.ytimg.com/vi/vux_L2oxCzI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDz8lTm1GIRZxpxp7CWkEYfMhssTg',
    text: 'Style That Matches Your Personality',
  },
  {
    id: '3',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHX3Iy5rwocjNqMK7mHe2le7yi8fBqmegu2Q&s',
    text: 'Comfort Meets Elegance',
  }
];

const categories = [
  { id: '1', name: 'Sofas', image: 'https://shopps.in/wp-content/uploads/2023/10/1200x1200-38-1024x1024.jpg' },
  { id: '2', name: 'Chairs', image: 'https://phirkcraft.co.in/cdn/shop/files/handmade_green_color_rocking_chair_aaram_kursi1.webp?v=1739803397' },
  { id: '3', name: 'Tables', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=60' },
  { id: '4', name: 'Beds', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=60' },
];

const newArrivals = [
  { id: '1', name: 'Velvet Sofa', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=60', rating: 4.7, price: 259 },
  { id: '2', name: 'Wooden ChairWooden Chair', image: 'https://www.google.com/imgres?q=image%20farnichar&imgurl=https%3A%2F%2Fomastradesinternational.com%2Fwp-content%2Fuploads%2F2017%2F07%2Fwooden-furniture-dimos-room-farnichar-pic-img.jpg&imgrefurl=https%3A%2F%2Fomastradesinternational.com%2Fproducts%2Fhomegoods%2Ffurniture%2Fwooden-furniture-dimos-room-farnichar-pic-img%2F&docid=F2HWb7ITs5nBhM&tbnid=g-zlnKrZeJW1PM&vet=12ahUKEwjEgbPVmZGQAxW4XmwGHZR1JKcQM3oECBcQAA..i&w=904&h=350&hcb=2&ved=2ahUKEwjEgbPVmZGQAxW4XmwGHZR1JKcQM3oECBcQAA' },
  { id: '3', name: 'Luxury Bed', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=60', rating: 4.8, price: 399 },
];

const HomeScreen = () => {
  const flatListRef = useRef<FlatList<any>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [likedItems, setLikedItems] = useState<string[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      const next = (activeIndex + 1) % bannerImages.length;
      if (flatListRef.current) {
        flatListRef.current.scrollToIndex({ index: next, animated: true });
      }
      setActiveIndex(next);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const toggleLike = (id: string) => {
    setLikedItems((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const onViewableItemsChanged = useRef(
    (info: { viewableItems: ViewToken<{ id: string; image: string; text: string; }>[]; changed: ViewToken<{ id: string; image: string; text: string; }>[] }) => {
      if (info.viewableItems.length > 0) {
        const idx = info.viewableItems[0].index;
        if (typeof idx === 'number') setActiveIndex(idx);
      }
    }
  ).current;

  const renderBanner = ({ item }: { item: { id: string; image: string; text: string } }) => (
    <View style={styles.bannerCard}>
      <Image source={{ uri: item.image }} style={styles.bannerImage} />
      <View style={styles.bannerOverlay}>
        <Text style={styles.bannerText}>{item.text}</Text>
        <TouchableOpacity style={styles.bannerButton}>
          <Text style={styles.bannerButtonText}>Shop Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderCategory = ({ item }: { item: { id: string; name: string; image: string } }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <Image source={{ uri: item.image }} style={styles.categoryImage} />
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  type ArrivalItem = {
    id: string;
    name: string;
    image: string;
    rating?: number;
    price?: number;
  };

  const renderArrival = ({ item }: { item: ArrivalItem }) => {
    const liked = likedItems.includes(item.id);
    return (
      <View style={styles.newCard}>
        <Image source={{ uri: item.image }} style={styles.newImage} />
        <TouchableOpacity
          onPress={() => toggleLike(item.id)}
          style={styles.heartButton}>
          <AntDesign
            name={liked ? 'heart' : 'heart'}
            size={18}
            color={liked ? 'red' : '#fff'}
          />
        </TouchableOpacity>

        <View style={styles.info}>
          <Text style={styles.itemName}>{item.name}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="gold" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
          
          <View style={styles.bottomRow}>
            <Text style={styles.price}>${item.price}</Text>
            <TouchableOpacity style={styles.addButton}>
              <Feather name="plus" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Banner carousel */}
      <FlatList
        ref={flatListRef}
        data={bannerImages}
        keyExtractor={(item) => item.id}
        renderItem={renderBanner}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
      />
      <View style={styles.dots}>
        {bannerImages.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, { backgroundColor: i === activeIndex ? 'tomato' : '#ccc' }]}
          />
        ))}
      </View>

      {/* Categories */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular Categories</Text>
      </View>
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15 }}
      />

      <View style={[styles.sectionHeader, { marginTop: 20 }]}>
        <Text style={styles.sectionTitle}>New Arrivals</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={newArrivals}
        renderItem={renderArrival}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 30 }}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  bannerCard: { width, height: 220 },
  bannerImage: { width: '100%', height: '100%' },
  bannerOverlay: { position: 'absolute', top: 50, left: 25 },
  bannerText: { fontSize: 20, fontWeight: 'bold', color: '#fff', width: width * 0.7 },

  bannerButton: {
    backgroundColor: 'tomato',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  dots: { flexDirection: 'row', justifyContent: 'center', marginVertical: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 4 },

sectionHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginHorizontal: 15,
  marginTop: 15,
  marginBottom: 10,
},
sectionTitle: {
  fontSize: 18,
  fontWeight: 'bold',
},
viewAll: {
  color: 'tomato',
  fontWeight: 'bold',
  fontSize: 14,
},

categoryCard: {
  width: 130,
  height: 150,
  borderRadius: 12,
  overflow: 'hidden',
  backgroundColor: '#fff',
  elevation: 4,
  marginRight: 15,
  marginBottom: 15,
},
categoryImage: {
  width: '100%',
  height: '100%',
  resizeMode: 'cover',
},
overlay: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  paddingVertical: 6,
  alignItems: 'center',
  justifyContent: 'center',
},
categoryName: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '600',
  textAlign: 'center',
},

newCard: {
  width: width * 0.6,
  marginRight: 15,
  borderRadius: 15,
  overflow: 'hidden',
  backgroundColor: '#fff',
  elevation: 4,
  height: 250,
  bottom:20
},
newImage: {
  width: '100%',
  height: 150,
},
heartButton: {
  position: 'absolute',
  top: 10,
  right: 10,
  backgroundColor: 'rgba(0,0,0,0.4)',
  padding: 6,
  borderRadius: 15,
},
info: {
  paddingHorizontal: 10,
  paddingTop: 8,
  paddingBottom: 10,
},
itemRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 6,
},
itemName: {
  fontSize: 15,
  fontWeight: 'bold',
  color: '#222',
  flexShrink: 1,
},
ratingRow: {
  flexDirection: 'row',
  alignItems: 'center',
},
ratingText: {
  fontSize: 12,
  marginLeft: 4,
  fontStyle: 'italic',
  color: '#555',
},
bottomRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 4,
},
price: {
  fontSize: 15,
  fontWeight: 'bold',
  color: '#000',
},
addButton: {
  backgroundColor: 'tomato',
  paddingVertical: 6,
  paddingHorizontal: 10,
  borderRadius: 12,
  justifyContent: 'center',
  alignItems: 'center',
},
});
