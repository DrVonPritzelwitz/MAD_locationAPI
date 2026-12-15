import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
	const [location, setLocation] = useState();
	const [errorMsg, setErrorMsg] = useState('');
	const [city, setCity] = useState('');

	useEffect(() => {}, []);

	const getLocationInfo = () => {	}

	let text = 'Waiting...';
	
	if (location) {
		text = errorMsg;

	} else if (location) { 
		text = '';

	}

	return (
		<View style={styles.mainContainer}>
			<View style={styles.headerContainer}>
				<Text style={styles.headerText}>What is my location?</Text>
			</View>
			<View>
				<Text style={styles.loadingText}>{text}</Text>
				<Text style={styles.locationText}>city</Text>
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