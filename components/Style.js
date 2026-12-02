import {StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  
//********************* */ Tab Bar Styling ************************************
  barStyle: {
    backgroundColor:'slateblue',
    height: '11%',
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
    bottom: 5,
  },

  tabBarIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0,
  },

  tabBarLabel: {
    position: 'center',
    alignItems: 'stretch',
    color: 'white',
  },

  //********************* */ Tutorial Styling ************************************
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)', 
    justifyContent: 'center',
    alignItems: 'center',
  },

  tutorialContainer: {
    backgroundColor: 'oldlace',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },

  tutorialText: {
    color: 'black',
    fontWeight: 'light',
    marginVertical: 5,
    fontSize: 15,
    textAlign: 'start',
  },

  tutorialButton: {
    position: 'relative',
    backgroundColor: 'goldenrod',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    width: '30%',
    marginHorizontal: 80,
  },
  //********************* */ Tab Bar (1) Launch-Pad Styling ******************
  background: {
    flex: 0.8, 
    width: '100%',
    height: '130%',
    
  },

  launchPadContainer: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  paragraph: {
    color: 'black',
    fontWeight: 'bold',
    marginVertical: 0,
    fontSize: 25,
    textAlign: 'center',
  },

  inLine: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 20,
    marginVertical: 10,
    bottom: -200,
  },

  header: {
    color: 'snow',
    backgroundColor: 'darkblue',
    fontWeight: 'light',
    fontSize: 18,
    padding: 5,
    borderRadius: 5,
    top: -50,
  },

  logoPs: {
    height: 115,
    width: 105,
    margin: 10,
    top: -25,
  },

  logoXbox: {
    height: 60,
    width: 60,
    margin: 30,
    top: -20,
  },

  socialLogo: {
    backgroundColor: 'midnightblue',
    borderRadius: 10,
    height: 32,
    width: 32,
    margin: 5,
    bottom: -75,
  },

  logoContainer: {
    alignItems: 'stretch',
    flexDirection:'row',
    paddingVertical: 0,
    paddingHorizontal: 0,
    marginVertical: 10,
  },

  logoContainerBottom: {
    alignItems: 'stretch',
    flexDirection:'row',
    paddingTop: 120,
  },

//********************* */ Tab Bar (2) Deals Styling ******************
  dealsContainer: {
    flexGrow: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'snow',
    marginBottom: 10,
    fontFamily: 'calibri',
  },

  card: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'stretch',
    padding: 1,
    marginVertical: 10,
    paddingVertical: 0,
    backgroundColor: 'gainsboro',
    borderRadius: 15,
    borderWidth: 1,
    width: '95%',
  },

  gameContainer: {
    flex: 1,
    alignItems: 'stretch',
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '50%',
    paddingHorizontal: 2,
    paddingVertical: 2,
  },

//**** LEFT Container of the GAME CARD */
  wrapper: {
    height: '100%',
    width: '100%',
    alignItems: 'stretch',
    flexDirection: 'column',
    marginHorizontal: 1,
    marginVertical: 1,
    paddingVertical: 1,
  },

  gameInformation: {
    flexDirection: 'column',
    height: '80%',
    width: '100%',
    alignItems: 'flex-start',
    marginHorizontal: 1,
    marginVertical: 1,
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'goldenrod',  
    backgroundColor: 'dimgrey',
  },

  heart: {
    alignItems: 'stretch',
    justifyContent: 'space-between',
    height: '20%',
    width: '100%',
    flexDirection: 'row',
    backgroundColor: 'dimgrey',
    marginHorizontal: 1,
    marginVertical: 1,
    borderWidth: 1,
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 15,
    borderColor: 'goldenrod',
  },

//**** RIGHT Container of the GAME CARD */
  wrapperRight: {
    height: '100%',
    width: '100%',
    alignItems: 'stretch',
    flexDirection: 'column',
    marginHorizontal: 1,
    marginVertical: 1,
    paddingVertical: 1,
  },

  gameImageContainer: {
    height: '80%',
    width: '100%',
    alignItems: 'stretch',
  },

  priceWrapper: {
    alignItems: 'stretch',
    justifyContent: 'center',
    height: '20%',
    width: '100%',
    flexDirection: 'row',
    backgroundColor: 'dimgrey',
    marginHorizontal: 1,
    marginVertical: 1,
    borderWidth: 1,
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 15,
    borderColor: 'goldenrod',
  },

  gameImage: {
    height: '100%',
    width: '100%',
    marginVertical: 1,
    marginHorizontal: 1,
    paddingVertical: 0,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'goldenrod',
  },  

  gameInfoText: {
    color: 'white',
    paddingVertical: 0,
  },

  gameTextTitle: {
    color: 'hotpink',
    fontWeight: 'bold',
  },

  fontAwesome: {
    alignItems: 'stretch',
    color: 'ghostwhite',
  },

//********************* */ FullScreen ****************************************
  fullscreen: {
    flex: 1,
    alignItems: 'stretch',
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '100%',
    maxHeight: '90%',
  },

  fsgameInfo: {
    flexDirection: 'column',
    height: '92%',
    width: '100%',
    alignItems: 'flex-start',
    marginHorizontal: 1,
    marginVertical: 1,
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'goldenrod',  
    backgroundColor: 'dimgrey',
  },

  fsImg: {
    height: '92%',
    width: '100%',
    alignItems: 'stretch',
  },

  fsImage: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '100%',
    maxHeight: '100%',
  },

  fsPrice: {
    alignItems: 'stretch',
    justifyContent: 'center',
    height: '8%',
    width: '100%',
    flexDirection: 'row',
    backgroundColor: 'dimgrey',
    marginHorizontal: 1,
    marginVertical: 1,
    borderWidth: 1,
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 15,
    borderColor: 'goldenrod',
  },

  fsHeart: {
    alignItems: 'stretch',
    justifyContent: 'space-between',
    height: '8%',
    width: '100%',
    flexDirection: 'row',
    backgroundColor: 'dimgrey',
    marginHorizontal: 1,
    marginVertical: 1,
    borderWidth: 1,
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 15,
    borderColor: 'goldenrod',
  },

//********************* */ Tab Bar (3) Subscription Styling ******************
  accountContainer: {
    flexGrow: 1,
    justifyContent: 'space-evenly',
    alignItems: 'stretch',
    backgroundColor: 'ivory',
    marginVertical: 0,
    paddingHorizontal: 5,
    paddingVertical: 0,
    paddingBottom: 50,
  },

  subscriptionContainer: {
    flexGrow: 1,
    justifyContent: 'space-evenly',
    alignItems: 'stretch',
    backgroundColor: 'ivory',
    paddingHorizontal: 5,
    paddingVertical: 5,
    paddingBottom: 50,
  },

  formContainer: {
    width: '90%',  
    padding: 10,
    marginHorizontal: 20,
    marginVertical: 5,
    borderRadius: 15,
    backgroundColor: 'dimgrey',
    alignItems: 'stretch',
    justifyContent: 'center',
  },

  form: {
    width: '100%',
    backgroundColor: 'khaki',
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
  },

  buttonWrapper: {
    backgroundColor: 'gainsboro',
    alignItems: 'center',
    alignSelf: 'center', 
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 15,
    borderColor: 'khaki',
    paddingVertical: 5,
    paddingHorizontal: 5,
    width: '50%',
    
  },

  button: {
    position: 'relative',
    backgroundColor: 'khaki',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 1,
    borderRadius: 15,
  },

  bigText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'gold',
    marginBottom: 10,
  },

  formText: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingVertical: 10,  
    paddingHorizontal: 10,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: 'grey',
    fontSize: 16,
  },

  buttonText: {
    position: 'relative',
    width: '100%',
    backgroundColor: 'gainsboro',
    borderRadius: 10,
    paddingVertical: 10,  
    paddingHorizontal: 10,
    fontSize: 16,
  },

  animatedContainer: {
    width: '95%',  
    padding: 0,
    marginHorizontal: 10,
    marginVertical: 10,
    borderRadius: 15,
    backgroundColor: 'dimgrey',
    alignItems: 'stretch',
    justifyContent: 'center',
  },

  animatedText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'gold',
    marginBottom: 10,
    paddingHorizontal: 20,
  },

//********************* */ FullScreen Tab Styling ******************
  arrows: {
    position: 'relative',
    width: '100%',
    backgroundColor: 'gainsboro',
  },
  
  //********************* */ Filter Options Styling ******************
  filter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },

  selectedFilter: {
    backgroundColor: 'khaki',
  },

  filterText: {
    paddingHorizontal: 10,
    marginHorizontal: 3,
    borderRadius: 8,
  },

  filterOption: {
    padding: 10,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 8,
    marginRight: 10,
  },


  modalView: {
    marginTop: 10,
    marginHorizontal: 20,
    backgroundColor: 'aliceblue',
    padding: 10,
    borderRadius: 15,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  modalLabel: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },

  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 10,
  },

  filterButton: {
    position: 'relative',
    backgroundColor: 'khaki',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 1,
    margin: 2,
    borderRadius: 15,
  },

  selectedFilterContainer: {
    marginTop: 5,
    paddingHorizontal: 5,
    marginHorizontal: 1,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'grey',
    backgroundColor: 'beige',
  },

  filterWrapper: {
    flexDirection: 'row',
    marginTop: 5,
    paddingHorizontal: 10,
    marginHorizontal: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'grey',
    backgroundColor: 'beige',
  },
  
});

export default styles;