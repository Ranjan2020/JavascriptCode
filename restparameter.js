function SelectCountryFromDropDown(...countryName){
    console.log("Select Country :", countryName);
    console.log(countryName.length);

    for(let e of countryName){
        console.log(e);
    }

}

SelectCountryFromDropDown('india','UK','USA','Australia','Russia');