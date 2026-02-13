import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Int "mo:core/Int";

actor {
  type ContactFormInput = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  type ContactForm = ContactFormInput and {
    id : Nat;
    contacted : Bool;
    timestamp : Time.Time;
  };

  module ContactForm {
    public func compareByTime(a : ContactForm, b : ContactForm) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let contactForms = Map.empty<Nat, ContactForm>();
  var nextId = 0;

  public shared ({ caller }) func submitContactForm(input : ContactFormInput) : async Nat {
    if (input.name.size() > 60 or input.email.size() > 60) {
      Runtime.trap("Name or email is too long");
    };
    if (input.phone.size() > 20) { Runtime.trap("Phone number is too long") };

    let id = nextId;
    nextId += 1;

    let form : ContactForm = {
      input with
      id;
      contacted = false;
      timestamp = Time.now();
    };

    contactForms.add(id, form);
    id;
  };

  public query ({ caller }) func getFormById(id : Nat) : async ContactForm {
    switch (contactForms.get(id)) {
      case (null) { Runtime.trap("Contact form not found") };
      case (?form) { form };
    };
  };

  public query ({ caller }) func getAllForms() : async [ContactForm] {
    contactForms.values().toArray();
  };

  public query ({ caller }) func getSortedForms() : async [ContactForm] {
    contactForms.values().toArray().sort(ContactForm.compareByTime);
  };

  public shared ({ caller }) func markAsContacted(id : Nat) : async () {
    switch (contactForms.get(id)) {
      case (null) { Runtime.trap("Contact form not found") };
      case (?form) {
        let updatedForm = { form with contacted = true };
        contactForms.add(id, updatedForm);
      };
    };
  };

  public query ({ caller }) func searchFormsByName(searchText : Text) : async [ContactForm] {
    contactForms.values().toArray().filter(
      func(form) {
        form.name.contains(#text searchText);
      }
    );
  };
};
