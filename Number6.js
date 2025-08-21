var record = [{
  "Name":"Gibo",
  "Age":16,
  "SkillSet" : [{
    "Skill":"SAP UI5"
  },{
    "Skill":"SAP HANA"
  }]
}, {
  "Name":"Patrick",
  "Age":22,
  "SkillSet" : [{
    "Skill":"SAP UI5"
  }, {
    "Skill":"SAP HANA"
  }, {
    "Skill":"SAP ABAP"
  }]
}, {
  "Name":"MJ",
  "Age":24,
  "SkillSet" : [{
    "Skill":"SAP HANA"
  }]
}];

var output = "Name: " + record[1]["Name"] + "\n" + "Age: " + record[1]["Age"];
console.log(output);