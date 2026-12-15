import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import * as Location from 'expo-location';

export default function App() {
	const [location, setLocation] = useState<Location.LocationObject | null>(null);
	const [errorMsg, setErrorMsg] = useState<string | null>(null);
	const [city, setCity] = useState('');

	useEffect(() => {
		async function getCurrentLocation() {

			let { status } = await Location.requestForegroundPermissionsAsync();

			if (status !== 'granted') {
				setErrorMsg('Permission to access location was denied');
				return;
			}

			let location = await Location.getCurrentPositionAsync({});
			setLocation(location);
		}

		getCurrentLocation();
	}, []);

	const getLocationInfo = async (location: Location.LocationObject) => {
		const baseUri = 'https://api.bigdatacloud.net/data/reverse-geocode-client';
		const longNum = location.coords.longitude;
		const latNum = location.coords.latitude;

		const locationApiUri = `${baseUri}?latitude=${latNum}&longitude=${longNum}&localityLanguage=en`;

		try {
			const response = await fetch(locationApiUri);
			const locationInfo = await response.json();
			setCity(locationInfo.locality)


		} catch (error) {
			console.error(error);
		}
	}

	let text = 'Waiting...';
	
	if (errorMsg) {
		text = errorMsg;

	} else if (location) {
		// text = JSON.stringify(location);
		text = '';
		getLocationInfo(location);
	}

	return (
		<View style={styles.mainContainer}>
			<View style={styles.headerContainer}>
				<Text style={styles.headerText}>What is my location?</Text>
			</View>
			<View>
				<Text style={styles.loadingText}>{text}</Text>
				<Text style={styles.locationText}>{city}</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	mainContainer: {
		flex: 1,
		padding: 20,
	},
	headerContainer: {
		padding: 7,
		backgroundColor: 'lightblue'
	},
	headerText: {
		fontSize: 18,
		fontWeight: 'bold',
		textAlign: 'center',
	},
	loadingText: {
		fontSize: 14,
		textAlign: 'center',
	},
	locationText: {
		fontSize: 20,
		textAlign: 'center',
	}
});